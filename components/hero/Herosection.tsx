import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  Headphones,
  ShoppingBag,
  Sparkles,
  Watch,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
      <div className="relative isolate min-h-[40rem] overflow-hidden rounded-[1.75rem] border border-[#e8e5df] bg-[#171717] sm:min-h-[36rem] lg:min-h-[38rem]">
        <Image
          src="/hero3.png"
          alt="Streetwear collection against a colorful city wall"
          fill
          priority
          sizes="(min-width: 1280px) 1216px, (min-width: 640px) 100vw, 100vw"
          className="object-cover object-[58%_42%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/95 via-[#171717]/80 to-[#171717]/35" />
        <div className="relative z-10 flex min-h-[40rem] items-center px-6 py-14 sm:min-h-[36rem] sm:px-10 lg:min-h-[38rem] lg:px-14">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D5A35B]/45 bg-[#171717]/55 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f0c98e] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Your everyday shopping destination
            </p>
            <h1 className="text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.055em] text-white sm:text-5xl lg:text-[3.75rem]">
              Everything you love.
              <span className="mt-1 block text-[#e2b875]">Just a click away.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Discover quality finds for every day, all in one place. Browse
              your favorites and enjoy a simpler way to shop.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/categories"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D5A35B] px-6 py-3 text-sm font-semibold text-[#171717] transition hover:bg-[#e2b875] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5A35B]"
              >
                Shop now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#featured-products"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#D5A35B] hover:bg-white/20"
              >
                Explore products
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-3 border-t border-white/20 pt-5 text-sm text-white/75">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D5A35B]/15 text-[#e2b875]">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>Thoughtful finds, easy browsing.</span>
            </div>
          </div>
        </div>

        <div className="absolute right-5 top-6 z-10 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-[0_15px_40px_-24px_rgba(23,23,23,0.35)] md:flex lg:right-10 lg:top-10">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fbf6ed] text-[#a87331]">
            <Watch className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-[#171717]">Everyday style</span>
        </div>
        <div className="absolute bottom-7 right-5 z-10 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-[0_15px_40px_-24px_rgba(23,23,23,0.35)] sm:flex lg:bottom-10 lg:right-10">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171717] text-white">
            <Headphones className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <span className="block text-sm font-semibold text-[#171717]">Find your next favorite</span>
            <span className="mt-0.5 block text-xs text-[#716f6b]">Explore the collection</span>
          </div>
          <ArrowDownRight className="ml-1 h-4 w-4 text-[#a87331]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
