// components/Footer.tsx
"use client";

import Link from "next/link";
import React from "react";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const customerLinks = [
    { href: "/", label: "Browse Products" },
    { href: "/categories", label: "All Categories" },
    { href: "/support/faq", label: "FAQ" },
    { href: "/support/contact", label: "Customer Support" },
  ];

  const vendorLinks = [
    { href: "/sell", label: "Start Selling" },
    { href: "/static/pricing", label: "Pricing Plans" },
    { href: "/support/contact", label: "Vendor Resources" },
  ];

//   const companyLinks = [
//     { href: "/about", label: "About Us" },
//     { href: "/careers", label: "Careers" },
//     { href: "/blog", label: "Blog" },
//     { href: "/press", label: "Press" },
//   ];

  return (
    <footer className="bg-[#171717] text-[#d6d1c8]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand & Description */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-sky-500 shadow-lg shadow-indigo-900/40">
              <span className="text-lg font-black text-[#171717]">B</span>
            </div>
            <h3 className="text-2xl font-black tracking-tight text-white">BabaGaniOnline</h3>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-[#d6d1c8]/85">
            Your trusted online marketplace connecting customers with premium products and reliable vendors across Pakistan.
          </p>

          <div className="flex items-center gap-3">
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d6d1c8] transition hover:border-[#D5A35B] hover:bg-[#D5A35B]/10 hover:text-white">
              <FiFacebook size={18} />
            </a>
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d6d1c8] transition hover:border-[#D5A35B] hover:bg-[#D5A35B]/10 hover:text-white">
              <FiInstagram size={18} />
            </a>
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d6d1c8] transition hover:border-[#D5A35B] hover:bg-[#D5A35B]/10 hover:text-white">
              <FiTwitter size={18} />
            </a>
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d6d1c8] transition hover:border-[#D5A35B] hover:bg-[#D5A35B]/10 hover:text-white">
              <FiYoutube size={18} />
            </a>
          </div>
        </div>

        {/* For Customers */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6">For Customers</h4>
          <ul className="space-y-3">
            {customerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-2 text-sm text-[#b8b2a8] transition hover:text-white"
                >
                  <span className="h-px w-0 bg-[#D5A35B] transition-all duration-300 group-hover:w-8" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* For Vendors */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6">For Vendors</h4>
          <ul className="space-y-3">
            {vendorLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-2 text-sm text-[#b8b2a8] transition hover:text-white"
                >
                  <span className="h-px w-0 bg-[#D5A35B] transition-all duration-300 group-hover:w-8" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company & Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6">Get in Touch</h4>
          <ul className="space-y-4 text-sm">
            {/* <li className="flex items-center gap-3 text-gray-400">
              <FiMail size={18} />
              <a href="mailto:support@babaganionline.com" className="hover:text-white transition">
                support@babaganionline.com
              </a>
            </li> */}
            <li className="flex items-center gap-3 text-[#b8b2a8]">
              <FiPhone size={18} />
              <Link href="/contact" className="hover:text-white transition">
              Contact
              </Link>
            </li>
            <li className="flex items-start gap-3 text-[#b8b2a8]">
              <FiMapPin size={18} className="mt-0.5" />
              <span>Lahore, Punjab, Pakistan</span>
            </li>
          </ul>

          
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-white/10 pt-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between px-6 text-sm text-[#b8b2a8] md:flex-row">
          <p>
            © {currentYear}{" "}
            <span className="font-semibold text-[#D5A35B]">BabaGaniOnline</span>. All rights reserved.
          </p>

          <div className="mt-4 flex items-center gap-6 md:mt-0">
            <Link href="/static/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/static/terms" className="hover:text-white transition">
              Terms of Service
            </Link>
            <Link href="/static/cookies" className="hover:text-white transition">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}