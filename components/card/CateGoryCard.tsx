"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  name: string;
  slug: string;
  imageUrl: string;
  productCount: number;
}

export default function CategoryCard({
  name,
  slug,
  imageUrl,
  productCount,
}: CategoryCardProps) {
  return (
    <article className="group w-40 shrink-0 sm:w-full">
      <Link
        href={`/categories/${slug}`}
        className="block h-full overflow-hidden rounded-2xl border border-[#e8e5df] bg-white shadow-[0_8px_24px_-20px_rgba(23,23,23,0.45)] transition duration-300 hover:-translate-y-1 hover:border-[#D5A35B] hover:shadow-[0_18px_36px_-24px_rgba(23,23,23,0.45)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[#efede8]">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 36vw, (max-width: 1024px) 28vw, 16vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-[#171717]/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white">
            <div>
              <h3 className="text-sm font-semibold leading-5 sm:text-base">{name}</h3>
              <p className="mt-1 text-xs text-white/80">{productCount} products</p>
            </div>
            <ArrowRight
              size={16}
              className="mb-0.5 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
