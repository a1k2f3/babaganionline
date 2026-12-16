// components/Navbar.tsx
"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiHome,
  FiGrid,
  FiMenu,
  FiX,
  FiPackage,
  FiHelpCircle,
  FiPhone,
  FiInfo,
  FiChevronRight,
  FiLogIn,
} from "react-icons/fi";

import NavSearch from "./Searchbar";
import { Heart } from "lucide-react";

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [cartItemCount] = useState(0); // ← can be made dynamic later
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status (client-side)
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token"); // ← change key if your token has different name
      setIsLoggedIn(!!token);
    };

    checkAuth();

    // Optional: listen for storage changes (multi-tab support)
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  const sidebarLinks = [
    { href: "/", label: "Home", icon: FiHome },
    { href: "/shop/orders", label: "Orders", icon: FiGrid },
    { href: "/categories", label: "Categories", icon: FiPackage },
    { href: "/about", label: "About Us", icon: FiInfo },
    { href: "/contact", label: "Contact", icon: FiPhone },
    { href: "/support", label: "Support", icon: FiHelpCircle },
  ];

  return (
    <>
      {/* ==================== DESKTOP NAVBAR ==================== */}
      <nav className="fixed left-0 right-0 top-0 z-50 hidden items-center justify-between border-b border-[#e8e5df] bg-white/95 px-5 py-3 backdrop-blur-md md:flex">
        <Link href="/" className="flex shrink-0 items-center gap-3 text-xl font-black tracking-tight text-[#171717]">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-[#F7F7F5]">
            <Image src="/logo2.jpg" alt="logo" width={40} height={40} className="h-full w-full object-cover" />
          </div>
          <span className="text-[#171717]">
            BabaGaniOnline
          </span>
        </Link>
        <div className="flex-1 max-w-xl mx-8">
          <NavSearch />
        </div>
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-[#716f6b] transition hover:text-[#a87331]">Home</Link>
          <Link href="/shop/orders" className="text-sm font-medium text-[#716f6b] transition hover:text-[#a87331]">Orders</Link>
          <Link href="/categories" className="text-sm font-medium text-[#716f6b] transition hover:text-[#a87331]">Categories</Link>
          <Link href="/about" className="text-sm font-medium text-[#716f6b] transition hover:text-[#a87331]">About</Link>
          <Link href="/contact" className="text-sm font-medium text-[#716f6b] transition hover:text-[#a87331]">Contact</Link>
          <Link href="/support" className="text-sm font-medium text-[#716f6b] transition hover:text-[#a87331]">Support</Link>
        </div>

        <div className="flex items-center gap-5 pl-2">
          <Link href="/shop/cart" className="relative rounded-full p-2.5 text-[#716f6b] transition hover:bg-[#F7F7F5] hover:text-[#171717]">
            <FiShoppingCart size={22} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm">
                {cartItemCount}
              </span>
            )}
          </Link>

          {/* ── Conditional Auth Button ── */}
          {isLoggedIn ? (
            <Link href="/profile" className="rounded-full p-2.5 text-[#716f6b] transition hover:bg-[#F7F7F5] hover:text-[#171717]">
              <FiUser size={22} />
            </Link>
          ) : (
            <Link
              href="/auth/login" // ← adjust route if your login page is /signin, /auth/login, etc.
              className="inline-flex items-center gap-2 rounded-lg bg-[#171717] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#38342d]"
            >
              <FiLogIn size={18} />
              <span>Login</span>
            </Link>
          )}
        </div>
      </nav>

      {/* ==================== MOBILE TOP HEADER ==================== */}
      <div className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-[#e8e5df] bg-white px-4 py-3 md:hidden">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="z-10 rounded-full p-2 text-[#34312c] transition hover:bg-[#fbf6ed] hover:text-[#a87331]"
          aria-label="Open menu"
        >
          <FiMenu size={24} />
        </button>

        <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-[#F7F7F5]">
            <Image src="/logo2.jpg" alt="BabaGaniOnline" width={32} height={32} className="h-full w-full object-cover" />
          </div>
          <span className="text-base font-bold text-[#171717]">BabaGani</span>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={`rounded-full p-2 transition-all duration-200 ${
              isSearchOpen ? "scale-105 bg-[#fbf6ed] text-[#a87331]" : "text-[#34312c] transition hover:scale-105 hover:bg-[#fbf6ed] hover:text-[#a87331]"
            }`}
            aria-label="Search"
          >
            <FiSearch size={22} />
          </button>

          <Link href="/shop/cart" className="relative rounded-full p-2 text-[#34312c] transition hover:bg-[#fbf6ed] hover:text-[#a87331]">
            <FiShoppingCart size={22} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm">
                {cartItemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile search dropdown – unchanged */}
      {isSearchOpen && (
        <div className="fixed left-0 right-0 top-[60px] z-40 border-b border-[#e8e5df] bg-white shadow-lg md:hidden">
          <div className="px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-gray-600 p-2 -ml-2 rounded-full hover:bg-gray-100 active:bg-gray-200 transition"
              >
                <FiX size={24} />
              </button>
              <div className="flex-1">
                <NavSearch />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MOBILE SIDEBAR ==================== */}
      {isSidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-[#171717]/45"
            onClick={() => setIsSidebarOpen(false)}
          />
          <div className="fixed left-0 top-0 z-50 h-full w-80 overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e8e5df] p-5">
              <h2 className="text-xl font-bold text-[#171717]">Menu</h2>
              <button onClick={() => setIsSidebarOpen(false)}>
                <FiX size={26} className="text-gray-600" />
              </button>
            </div>

            <nav className="p-4 space-y-1">
              {sidebarLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsSidebarOpen(false)}
                    className="group flex items-center justify-between rounded-xl p-4 text-[#34312c] transition hover:bg-[#fbf6ed] hover:text-[#815b2d]"
                  >
                    <div className="flex items-center gap-4">
                      <Icon size={22} className="text-[#716f6b] group-hover:text-[#a87331]" />
                      <span className="font-medium">{link.label}</span>
                    </div>
                    <FiChevronRight className="text-[#b8b2a8] group-hover:text-[#a87331]" />
                  </Link>
                );
              })}

              {/* Optional: add Login / Profile in sidebar too */}
              <div className="mt-4 border-t border-[#e8e5df] pt-4">
                {isLoggedIn ? (
                  <Link
                    href="/profile"
                    onClick={() => setIsSidebarOpen(false)}
                    className="flex items-center gap-4 rounded-xl p-4 text-[#34312c] transition hover:bg-[#fbf6ed] hover:text-[#815b2d]"
                  >
                    <FiUser size={22} />
                    <span className="font-medium">Profile</span>
                  </Link>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={() => setIsSidebarOpen(false)}
                    className="flex items-center gap-4 rounded-xl p-4 font-medium text-[#815b2d] transition hover:bg-[#fbf6ed]"
                  >
                    <FiLogIn size={22} />
                    <span>Login / Sign up</span>
                  </Link>
                )}
              </div>
            </nav>
          </div>
        </>
      )}

      {/* ==================== MOBILE BOTTOM NAV ==================== */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-[#e8e5df] bg-white py-3 shadow-lg md:hidden">
        <Link href="/" className="flex flex-col items-center text-[#716f6b] transition hover:text-[#a87331]">
          <FiHome size={24} />
          <span className="text-xs mt-1">Home</span>
        </Link>

        <Link href="/shop/orders" className="flex flex-col items-center text-[#716f6b] transition hover:text-[#a87331]">
          <FiGrid size={24} />
          <span className="text-xs mt-1">Orders</span>
        </Link>

        {/* ── Conditional in bottom nav ── */}
        {isLoggedIn ? (
          <Link href="/profile" className="flex flex-col items-center text-[#716f6b] transition hover:text-[#a87331]">
            <FiUser size={24} />
            <span className="text-xs mt-1">Profile</span>
          </Link>
        ) : (
          <Link href="/auth/login" className="flex flex-col items-center text-[#716f6b] transition hover:text-[#a87331]">
            <FiLogIn size={24} />
            <span className="text-xs mt-1 ">Login</span>
          </Link>
        )}

        <Link href="/shop/cart" className="relative flex flex-col items-center text-[#716f6b] transition hover:text-[#a87331]">
          <div className="relative">
            <FiShoppingCart size={24} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </div>
          <span className="text-xs mt-1">Cart</span>
        </Link>

        <Link href="/profile/wishlist" className="flex flex-col items-center text-[#716f6b] transition hover:text-[#a87331]">
          <Heart size={24} />
          <span className="text-xs mt-1">Wishlist</span>
        </Link>
      </nav>

      {/* Content padding for fixed elements */}
      <div className="h-[60px] md:h-[88px]" />
    </>
  );
};

export default Navbar;