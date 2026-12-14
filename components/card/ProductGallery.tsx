"use client";

import Image from "next/image";
import { useState } from "react";
import type { PointerEvent } from "react";

interface ImageItem {
  id: string;
  url: string;
}

export default function ProductGallery({
  images,
  productName,
}: {
  images: ImageItem[];
  productName: string;
}) {
  const [activeImage, setActiveImage] = useState(images[0]?.url ?? "");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    setTilt({
      x: (0.5 - y) * 14,
      y: (x - 0.5) * 14,
    });
  };

  return (
    <div className="space-y-3 p-3 sm:space-y-4 sm:p-5">
      <div
        className="group relative aspect-square overflow-hidden rounded-xl bg-slate-50 [perspective:1100px] [touch-action:pan-y]"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        aria-label={`Interactive product image for ${productName}. Move your pointer to tilt the image.`}
        role="img"
      >
        <div
          className="absolute inset-0 transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.x === 0 && tilt.y === 0 ? 1 : 1.035})`,
            transformStyle: "preserve-3d",
          }}
        >
          {activeImage ? (
            <Image
              src={activeImage}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              quality={82}
              className="object-contain drop-shadow-[0_20px_28px_rgba(15,23,42,0.12)]"
              priority
            />
          ) : (
            <div className="absolute inset-0" aria-hidden="true" />
          )}
        </div>
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
          style={{
            background: `radial-gradient(circle at ${50 + tilt.y * 2.2}% ${50 - tilt.x * 2.2}%, rgba(255,255,255,0.35), transparent 42%)`,
          }}
          aria-hidden="true"
        />
        <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-[10px] font-medium text-slate-600 opacity-0 shadow-sm backdrop-blur transition-opacity group-hover:opacity-100 [@media(hover:none)]:opacity-100 motion-reduce:transition-none">
          Move or drag to explore
        </span>
      </div>

      {images.length > 1 && (
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:gap-3">
          {images.map((image, index) => (
            <button
              key={`${image.id}-${index}`}
              type="button"
              onClick={() => setActiveImage(image.url)}
              aria-label={`View image ${index + 1} of ${productName}`}
              aria-pressed={activeImage === image.url}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-slate-50 sm:h-20 sm:w-20 ${
                activeImage === image.url
                  ? "border-slate-900"
                  : "border-transparent hover:border-slate-300"
              }`}
            >
              <Image
                src={image.url}
                alt=""
                fill
                sizes="80px"
                className="object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
