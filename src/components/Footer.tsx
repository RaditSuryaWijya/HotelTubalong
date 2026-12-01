import React from "react";
import Link from "next/link";
import { MapPin, Phone, ShieldCheck, Clock } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { hotelInfo } from "@/data/hotel";

export function Footer() {
  return (
    <footer className="no-print border-t border-gold-warm/25 bg-emerald-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo variant="light" size="md" />
            <p className="text-sm leading-relaxed text-white/80">
              {hotelInfo.tagline}. Akomodasi bersih, tenang, dan terpercaya dengan
              {" "}
              {hotelInfo.totalRooms} kamar di pusat kota Taliwang, Sumbawa Barat.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-warm/40 bg-emerald-dark/60 px-3 py-1 text-xs font-medium text-gold-light">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Syariah Hospitality Certified</span>
            </div>
          </div>

          {/* Alamat & Kontak */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-semibold text-gold-light">
              Kontak & Lokasi
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-warm" />
                <span>{hotelInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-warm" />
                <a
                  href={`https://wa.me/${hotelInfo.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light hover:underline"
                >
                  WhatsApp: {hotelInfo.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-warm" />
                <span>Telepon: {hotelInfo.phoneDisplay}</span>
              </li>
            </ul>
          </div>

          {/* Jam Operasional & Kebijakan */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-semibold text-gold-light">
              Kebijakan Menginap
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-warm" />
                <div>
                  <p className="font-medium text-white">Check-in: {hotelInfo.checkInWindow}</p>
                  <p className="text-white/75">Check-out: {hotelInfo.checkOutWindow}</p>
                </div>
              </li>
              <li className="rounded-lg border border-gold-warm/30 bg-emerald-dark/60 p-3 text-xs leading-relaxed text-white/90">
                <strong className="block text-gold-light">Prinsip Syariah:</strong>
                {hotelInfo.syariahPolicy}
              </li>
            </ul>
          </div>

          {/* Navigasi Cepat */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-semibold text-gold-light">
              Navigasi Cepat
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/#kamar" className="hover:text-gold-light">
                  Pilihan Kamar & Harga Direct
                </Link>
              </li>
              <li>
                <Link href="/#keunggulan" className="hover:text-gold-light">
                  Keunggulan Direct Booking
                </Link>
              </li>
              <li>
                <Link href="/#fasilitas" className="hover:text-gold-light">
                  Fasilitas Hotel
                </Link>
              </li>
              <li>
                <Link href="/#lokasi" className="hover:text-gold-light">
                  Peta & Landmark Terdekat
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-gold-light">
                  Halaman Konfirmasi Booking
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {hotelInfo.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>Direct Booking Resmi • Tanpa Biaya Perantara</p>
        </div>
      </div>
    </footer>
  );
}
