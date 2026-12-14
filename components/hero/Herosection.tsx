import Link from "next/link";
import { ArrowRight, Watch } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
      <div className="relative isolate grid min-h-[22rem] overflow-hidden rounded-3xl bg-[#f5efe7] sm:min-h-[26rem] lg:grid-cols-[1fr_0.9fr]">
        <div className="relative z-10 flex items-center px-6 py-12 sm:px-10 lg:px-14">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
              Everyday essentials, thoughtfully picked
            </p>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
              Discover something{" "}
              <span className="text-orange-600">you’ll love.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
              Shop watches, headphones, and more with a smooth, dependable
              shopping experience from Baba Gani Online.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/categories"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
              >
                Shop categories <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#featured-products"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white"
              >
                Explore products
              </Link>
            </div>
          </div>
        </div>

        <div className="relative hidden min-h-[22rem] items-center justify-center lg:flex">
          <div className="absolute right-[12%] top-[12%] h-72 w-72 rounded-full bg-white/70" />
          <div className="absolute right-[18%] top-[19%] h-56 w-56 rounded-full border border-orange-200/80" />
          <div className="relative flex h-64 w-64 rotate-[-8deg] items-center justify-center rounded-[2.5rem] border border-white/80 bg-white/80 shadow-[0_30px_70px_-35px_rgba(80,52,25,0.45)]">
            <div className="absolute inset-5 rounded-[2rem] border border-orange-100" />
            <Watch className="h-40 w-40 text-slate-900" strokeWidth={1.15} aria-hidden="true" />
          </div>
          <div className="absolute right-8 top-8 rounded-2xl bg-white/90 px-5 py-4 shadow-sm">
            <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">
              A little upgrade
            </span>
            <span className="mt-1 block text-2xl font-bold leading-none text-slate-950">
              Every day
            </span>
          </div>
          <div className="absolute bottom-8 left-4 rounded-full border border-white/70 bg-white/75 px-4 py-2 text-sm font-medium text-slate-700">
            Find your new favorite
          </div>
        </div>
      </div>
    </section>
  );
}
