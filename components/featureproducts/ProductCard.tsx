"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

interface Tag {
  name: string;
  slug: string;
  color: string;
}

interface Category {
  name: string;
  slug: string;
}

interface Brand {
  name: string;
}

interface ImageObj {
  url: string;
  public_id?: string;
}

interface Product {
  _id: string;
  name: string;
  price: number;
  discountPrice?: number;
  currency?: string;
  thumbnail?: string;
  images?: ImageObj[];
  category?: Category | null;
  brand?: Brand | null;
  tags?: Tag[];
  rating?: number;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.thumbnail || product.images?.[0]?.url;
  const currency = product.currency || "Rs";
  const originalPrice = Number(product.price) || 0;
  const salePrice = product.discountPrice !== undefined ? Number(product.discountPrice) : undefined;
  const hasDiscount = salePrice !== undefined && salePrice > 0 && salePrice < originalPrice;
  const finalPrice = hasDiscount ? salePrice : originalPrice;
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - salePrice) / originalPrice) * 100)
    : 0;

  return (
    <article className="group h-full">
      <Link href={`/product/${product._id}`} className="block h-full">
        <div className="h-full overflow-hidden rounded-2xl border border-[#e8e5df] bg-white shadow-[0_8px_24px_-22px_rgba(23,23,23,0.5)] transition duration-300 hover:-translate-y-1 hover:border-[#D5A35B] hover:shadow-[0_20px_40px_-26px_rgba(23,23,23,0.4)]">
          <div className="relative aspect-square overflow-hidden bg-[#f1efeb]">
            {image ? (
              <Image
                src={image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 bg-[#f1efeb]" aria-hidden="true" />
            )}

            {hasDiscount && discountPercent > 0 && (
              <span className="absolute left-3 top-3 rounded-full bg-[#171717] px-2.5 py-1 text-[11px] font-semibold text-white">
                -{discountPercent}%
              </span>
            )}

          </div>

          <div className="space-y-2.5 p-3.5 sm:p-4">
            <h3 className="line-clamp-2 min-h-10 text-sm font-medium leading-5 text-[#34312c] transition-colors group-hover:text-[#815b2d]">
              {product.name}
            </h3>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="text-base font-semibold text-[#171717]">
                {currency} {finalPrice.toLocaleString("en-PK")}
              </span>
              {hasDiscount && (
                <span className="text-xs text-[#89857e] line-through">
                  {currency} {originalPrice.toLocaleString("en-PK")}
                </span>
              )}
            </div>
            {product.rating !== undefined && Number.isFinite(Number(product.rating)) && (
              <span className="inline-flex items-center gap-1 text-xs text-[#716f6b]">
                <Star size={13} className="fill-[#D5A35B] text-[#B77F36]" aria-hidden="true" />
                <span>{Number(product.rating).toFixed(1)}</span>
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
