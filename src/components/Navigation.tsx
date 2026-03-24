"use client";

import Image from "next/image";
import { useState } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Clients", href: "#clients" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact-form" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-8 h-20 flex items-center justify-between">
        <Image
          src="/logo.png"
          alt="KJ Films"
          width={240}
          height={80}
          className="h-16 w-auto"
          priority
        />

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              className="text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity cursor-pointer"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Hamburger button */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-6 bg-white transition-all duration-300 ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white transition-all duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-96" : "max-h-0"} bg-black/90 backdrop-blur-md`}
      >
        <div className="flex flex-col px-8 pb-6 pt-2 gap-5">
          {links.map((link) => (
            <a
              key={link.href}
              className="text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity cursor-pointer"
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
