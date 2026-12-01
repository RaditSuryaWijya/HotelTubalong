"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { hotelInfo } from "@/data/hotel";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/#keunggulan", label: "Direct Booking" },
    { href: "/#kamar", label: "Kamar & Tarif" },
    { href: "/#fasilitas", label: "Fasilitas" },
    { href: "/#lokasi", label: "Lokasi" },
    { href: "/#ulasan", label: "Ulasan" },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-emerald-deep/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="focus:outline-none">
          <BrandLogo variant="dark" size="md" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-charcoal/80 transition-colors hover:text-emerald-deep"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${hotelInfo.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg border border-emerald-deep/20 bg-emerald-soft px-3.5 py-2 text-xs font-semibold text-emerald-deep transition hover:bg-emerald-deep hover:text-white lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{hotelInfo.whatsappDisplay}</span>
          </a>

          <Link
            href="/#kamar"
            className="hidden rounded-lg bg-emerald-deep px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-dark sm:inline-flex"
          >
            Pesan Sekarang
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-emerald-deep/15 p-2 text-emerald-deep md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-emerald-deep/10 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-charcoal hover:bg-emerald-soft hover:text-emerald-deep"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/#kamar"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-lg bg-emerald-deep px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Cek Kamar & Harga Direct
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
