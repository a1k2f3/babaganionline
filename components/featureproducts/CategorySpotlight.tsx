"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Headphones, Watch } from "lucide-react";
import ProductCard from "./ProductCard";

interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: { url: string; public_id: string };
  productCount?: number;
}

interface Product {
  _id: string;
  name: string;
  price: number;
  discountPrice?: number;
  currency?: string;
  thumbnail?: string;
  images?: { url: string; public_id?: string }[];
  category?: { name: string; slug: string } | null;
  rating?: number;
  status?: string;
  stock?: number;
}

interface ProductShelf {
  title: string;
  category: Category | null;
  products: Product[];
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

const shelfDefinitions = [
  {
    title: "Timeless watches",
    categoryPattern: /watch|timepiece/i,
    Icon: Watch,
    description: "Find the right finishing touch for every day.",
  },
  {
    title: "Headphones & audio",
    categoryPattern: /headphone|headset|earphone|audio/i,
    Icon: Headphones,
    description: "Bring your favorite sounds along with you.",
  },
];

export default function CategorySpotlight() {
  const [shelves, setShelves] = useState<ProductShelf[]>(
    shelfDefinitions.map(({ title }) => ({ title, category: null, products: [] }))
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const loadShelves = async () => {
      try {
        if (!API_BASE) throw new Error("API base URL is not configured");

        const categoriesResponse = await fetch(`${API_BASE}/api/categories`, {
          signal: controller.signal,
        });
        if (!categoriesResponse.ok) {
          throw new Error(`Failed to load categories (${categoriesResponse.status})`);
        }

        const categoriesResult = await categoriesResponse.json();
        if (!categoriesResult.success || !Array.isArray(categoriesResult.data)) {
          throw new Error("Invalid categories response");
        }

        const categories: Category[] = categoriesResult.data;
        const nextShelves = await Promise.all(
          shelfDefinitions.map(async (definition) => {
            const category =
              categories.find((item) =>
                definition.categoryPattern.test(`${item.name} ${item.slug}`)
              ) ?? null;

            if (!category) {
              return { title: definition.title, category, products: [] };
            }

            const response = await fetch(
              `${API_BASE}/api/products/category/${encodeURIComponent(category.slug)}`,
              { signal: controller.signal }
            );
            if (response.status === 404) {
              return { title: definition.title, category, products: [] };
            }
            if (!response.ok) {
              throw new Error(`Failed to load ${category.name} (${response.status})`);
            }

            const result = await response.json();
            const products: Product[] = Array.isArray(result.products)
              ? result.products
              : Array.isArray(result.data)
                ? result.data
                : [];

            return {
              title: definition.title,
              category,
              products: products
                .filter((product) => product.status === "active" && (product.stock ?? 1) > 0)
                .slice(0, 4),
            };
          })
        );

        if (!controller.signal.aborted) setShelves(nextShelves);
      } catch (cause) {
        if (controller.signal.aborted) return;
        console.error("Featured category products fetch error:", cause);
        setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void loadShelves();
    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-12">
      {shelves.map((shelf, index) => {
        const definition = shelfDefinitions[index];
        const Icon = definition.Icon;

        return (
          <section key={shelf.title}>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#a87331]">
                  {index === 0 ? "Make time for you" : "Listen your way"}
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                  {shelf.title}
                </h2>
                <p                 className="mt-2 text-sm text-[#716f6b]">{definition.description}</p>
              </div>
              {shelf.category && (
                <Link
                  href={`/categories/${shelf.category.slug}`}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#34312c] transition hover:text-[#a87331]"
                >
                  View all <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            {error ? (
              <p role="status" className="rounded-2xl bg-white px-5 py-8 text-sm text-[#716f6b]">
                Products are temporarily unavailable. Please try again later.
              </p>
            ) : loading ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
                {Array.from({ length: 4 }, (_, item) => (
                  <div key={item} className="aspect-[3/4] animate-pulse rounded-2xl bg-[#e8e5df]" />
                ))}
              </div>
            ) : shelf.products.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
                {shelf.products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fbf6ed] text-[#a87331]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="text-sm text-[#716f6b]">
                  {shelf.category
                    ? `There are no ${shelf.category.name.toLowerCase()} products available right now.`
                    : `The ${shelf.title.toLowerCase()} category is coming soon.`}
                </p>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
