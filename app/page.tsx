import HeroSection from '@/components/hero/Herosection';
import DealsSection from '@/components/card/DealsSection';
import CategoriesSection from '@/components/card/CategorySection';
import CategorySpotlight from '@/components/featureproducts/CategorySpotlight';
import { Truck, Lock, RotateCcw, Shield } from 'lucide-react';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Shopping in Pakistan",
  description: "Browse products and categories at Baba Gani Online.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Baba Gani Online | Online Shopping in Pakistan",
    description: "Browse products and categories at Baba Gani Online.",
    url: "/",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f7]">
      <HeroSection />

      <section className="px-4 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white py-4 md:grid-cols-4">
          <div className="flex items-center justify-center gap-3 px-3 py-2">
            <Truck className="h-5 w-5 shrink-0 text-orange-500" />
            <div>
              <p className="text-xs font-semibold text-slate-900 sm:text-sm">Fast delivery</p>
              <p className="text-[11px] text-slate-500 sm:text-xs">Across Pakistan</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 px-3 py-2">
            <RotateCcw className="h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="text-xs font-semibold text-slate-900 sm:text-sm">Easy returns</p>
              <p className="text-[11px] text-slate-500 sm:text-xs">Simple return process</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 px-3 py-2">
            <Lock className="h-5 w-5 shrink-0 text-blue-600" />
            <div>
              <p className="text-xs font-semibold text-slate-900 sm:text-sm">Secure checkout</p>
              <p className="text-[11px] text-slate-500 sm:text-xs">Shop with confidence</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 px-3 py-2">
            <Shield className="h-5 w-5 shrink-0 text-rose-500" />
            <div>
              <p className="text-xs font-semibold text-slate-900 sm:text-sm">Customer care</p>
              <p className="text-[11px] text-slate-500 sm:text-xs">Here when you need us</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoriesSection />
        </div>
      </section>

      <section className="bg-[#faf9f7] py-12 md:py-16">
        <div id="featured-products" className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <CategorySpotlight />
        </div>
      </section>

      <DealsSection />

    </main>
  );
}
