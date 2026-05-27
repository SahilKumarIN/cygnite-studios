"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Services",
    href: "/services",
  },
  {
    name: "Our Works",
    href: "/works",
  },
  {
    name: "About Us",
    href: "/about",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200/60 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* LOGO */}
        <Link href="/" className="flex items-center space-x-3">
          <Image
            src={require("../assets/logo.png")}
            width={50}
            height={50}
            alt="Cygnite Studios logo"
            className="rounded-xl border border-gray-200"
          />

          <div className="-space-y-1">
            <h1 className="text-xl font-bold tracking-wide text-gray-900 ">
              Cygnite Studios
            </h1>

            <p className="text-sm text-gray-500">Design. Develop. Deploy.</p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <ul className="hidden items-center space-x-8 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`relative text-sm font-medium transition-all duration-300 ${
                    isActive ? "text-black" : "text-gray-500 hover:text-black"
                  }`}
                >
                  {item.name}

                  {/* ACTIVE ROUTE INDICATOR */}
                  <span
                    className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-black transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl border border-gray-200 bg-white/80 p-2 text-gray-800 shadow-sm backdrop-blur-lg transition hover:bg-gray-100 md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="border-t border-gray-200 bg-white/80 px-6 py-5 backdrop-blur-2xl">
          <ul className="flex flex-col space-y-5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block text-base font-medium transition ${
                      isActive ? "text-black" : "text-gray-500 hover:text-black"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
