"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  BadgePercent,
  BedDouble,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Coffee,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Users,
  Wifi,
  Wind,
} from "lucide-react";
import {
  directBookingBenefits,
  formatRupiah,
  guestReviews,
  hotelFacilities,
  hotelInfo,
  nearbyLandmarks,
  rooms,
} from "@/data/hotel";
import {
  addDaysISO,
  calculateNights,
  formatDateIndo,
  getTodayISO,
} from "@/lib/booking";

export function HomeClient() {
  const today = useMemo(() => getTodayISO(), []);
  const tomorrow = useMemo(() => addDaysISO(today, 1), [today]);

  const [checkIn, setCheckIn] = useState<string>(today);
  const [checkOut, setCheckOut] = useState<string>(tomorrow);
  const [roomCount, setRoomCount] = useState<number>(1);
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);

  const [filterActive, setFilterActive] = useState<boolean>(false);
  const [dateError, setDateError] = useState<string>("");

  const nights = calculateNights(checkIn, checkOut);

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    setDateError("");
    if (val >= checkOut) {
      setCheckOut(addDaysISO(val, 1));
    }
  };

  const handleCheckOutChange = (val: string) => {
    if (val <= checkIn) {
      setDateError("Tanggal check-out harus lebih besar dari tanggal check-in.");
    } else {
      setDateError("");
    }
    setCheckOut(val);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nights <= 0) {
      setDateError("Tanggal check-out harus minimal 1 malam setelah check-in.");
      return;
    }
    setDateError("");
    setFilterActive(true);
    const el = document.getElementById("kamar");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const adultsPerRoom = Math.ceil(adults / roomCount);
  const childrenPerRoom = Math.ceil(children / roomCount);

  const displayedRooms = useMemo(() => {
    if (!filterActive) return rooms;
    return rooms.filter(
      (room) =>
        room.maxAdults >= adultsPerRoom &&
        room.maxChildren >= childrenPerRoom &&
        room.availableUnits >= roomCount
    );
  }, [filterActive, adultsPerRoom, childrenPerRoom, roomCount]);

  const effectiveNights = nights > 0 ? nights : 1;

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-emerald-deep text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: "url('/images/hero-hotel.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-emerald-dark/85 via-emerald-deep/80 to-emerald-dark/95"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold-warm/40 bg-emerald-dark/70 px-3.5 py-1.5 text-xs font-medium text-gold-light backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-warm" />
              <span>Direct Booking Resmi • Best Rate Guarantee</span>
              <span className="text-white/40">|</span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3 fill-gold-warm text-gold-warm" />
                {hotelInfo.rating.toFixed(1)}/5 ({hotelInfo.reviewCount} Ulasan)
              </span>
            </div>

            <h1 className="font-editorial text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {hotelInfo.name}
            </h1>

            <p className="text-base leading-relaxed text-white/85 sm:text-lg">
              {hotelInfo.tagline}. Nikmati kenyamanan menginap yang bersih, tenang,
              dan berprinsip syariah di Jl. Jend. Sudirman No. 111 — lengkap dengan{" "}
              <strong className="font-semibold text-gold-light">
                gratis sarapan diantar ke kamar
              </strong>{" "}
              serta tarif hemat tanpa biaya aplikasi pihak ketiga.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-white/80 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold-warm" />
                Pusat Kota Taliwang, KSB
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-4 w-4 text-gold-warm" />
                {hotelInfo.totalRooms} Kamar Nyaman
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold-warm" />
                Check-in {hotelInfo.checkInWindow}
              </span>
            </div>
          </div>

          {/* INTERACTIVE BOOKING BAR */}
          <div className="mt-10 rounded-2xl border border-gold-warm/30 bg-white p-4 text-charcoal shadow-2xl sm:p-6">
            <form onSubmit={handleSearchSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
                {/* Check-in */}
                <div className="lg:col-span-3">
                  <label
                    htmlFor="checkIn"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-soft"
                  >
                    <Calendar className="h-3.5 w-3.5 text-emerald-deep" />
                    Check-in
                  </label>
                  <input
                    id="checkIn"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-3.5 py-2.5 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                    required
                  />
                </div>

                {/* Check-out */}
                <div className="lg:col-span-3">
                  <label
                    htmlFor="checkOut"
                    className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-soft"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-emerald-deep" />
                      Check-out
                    </span>
                    {nights > 0 && (
                      <span className="rounded-full bg-emerald-soft px-2 py-0.5 text-[11px] font-bold normal-case text-emerald-deep">
                        {nights} Malam
                      </span>
                    )}
                  </label>
                  <input
                    id="checkOut"
                    type="date"
                    min={addDaysISO(checkIn, 1)}
                    value={checkOut}
                    onChange={(e) => handleCheckOutChange(e.target.value)}
                    className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-3.5 py-2.5 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                    required
                  />
                </div>

                {/* Kamar & Tamu */}
                <div className="grid grid-cols-3 gap-2.5 sm:col-span-2 lg:col-span-3">
                  <div>
                    <label
                      htmlFor="roomCount"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-soft"
                    >
                      Kamar
                    </label>
                    <select
                      id="roomCount"
                      value={roomCount}
                      onChange={(e) => setRoomCount(Number(e.target.value))}
                      className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-2.5 py-2.5 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="adults"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-soft"
                    >
                      Dewasa
                    </label>
                    <select
                      id="adults"
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-2.5 py-2.5 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="children"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-soft"
                    >
                      Anak
                    </label>
                    <select
                      id="children"
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-2.5 py-2.5 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none"
                    >
                      {[0, 1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="sm:col-span-2 lg:col-span-3">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-warm px-5 py-3 text-sm font-bold text-charcoal shadow-md transition hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold-warm/50"
                  >
                    <span>Cek Ketersediaan & Harga</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {dateError && (
                <p className="text-xs font-medium text-red-600">{dateError}</p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* KEUNGGULAN DIRECT BOOKING */}
      <section id="keunggulan" className="border-b border-emerald-deep/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-warm">
              Kenapa Direct Booking? • Why Book Direct
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-emerald-deep sm:text-4xl">
              Lebih Hemat & Terjamin Pesan Langsung
            </h2>
            <p className="mt-3 text-sm text-slate-soft sm:text-base">
              Pemesanan langsung melalui website resmi kami memberikan tarif terbaik
              tanpa perantara dan komunikasi langsung dengan resepsionis.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {directBookingBenefits.map((item) => {
              const Icon =
                item.icon === "badge-percent"
                  ? BadgePercent
                  : item.icon === "message-check"
                    ? MessageCircle
                    : item.icon === "coffee"
                      ? Coffee
                      : SlidersHorizontal;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-emerald-deep/10 bg-ivory p-6 transition hover:border-gold-warm/60 hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-soft text-emerald-deep">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-warm">
                    {item.titleEn}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-soft">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* KATALOG KAMAR */}
      <section id="kamar" className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-warm">
                Pilihan Kamar • Room Selection
              </span>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-emerald-deep sm:text-4xl">
                Kamar Nyaman dengan Tarif Direct Booking
              </h2>
              <p className="mt-2 text-sm text-slate-soft">
                Estimasi total dihitung untuk{" "}
                <strong className="text-charcoal">
                  {effectiveNights} malam ({formatDateIndo(checkIn)} –{" "}
                  {formatDateIndo(checkOut)})
                </strong>{" "}
                • {roomCount} kamar • {adults} dewasa
                {children > 0 ? `, ${children} anak` : ""}.
              </p>
            </div>

            {filterActive && (
              <button
                type="button"
                onClick={() => setFilterActive(false)}
                className="self-start rounded-lg border border-emerald-deep/25 bg-white px-4 py-2 text-xs font-semibold text-emerald-deep transition hover:bg-emerald-soft md:self-auto"
              >
                Tampilkan Semua Tipe Kamar
              </button>
            )}
          </div>

          {displayedRooms.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-gold-warm/40 bg-white p-8 text-center">
              <p className="font-serif text-2xl font-bold text-emerald-deep">
                Belum ada tipe kamar tunggal yang sesuai untuk {adults} dewasa &{" "}
                {children} anak dalam {roomCount} kamar.
              </p>
              <p className="mt-2 text-sm text-slate-soft">
                Silakan tambah jumlah kamar pada kolom pencarian di atas atau
                tampilkan semua tipe kamar untuk memilih kombinasi kamar.
              </p>
              <button
                type="button"
                onClick={() => setFilterActive(false)}
                className="mt-5 rounded-xl bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-dark"
              >
                Lihat Semua Tipe Kamar
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-8 lg:grid-cols-3">
              {displayedRooms.map((room) => {
                const totalEstimate =
                  room.pricePerNight * effectiveNights * roomCount;
                const bookingHref = `/booking?room=${encodeURIComponent(
                  room.id
                )}&checkIn=${encodeURIComponent(
                  checkIn
                )}&checkOut=${encodeURIComponent(
                  checkOut
                )}&rooms=${roomCount}&adults=${adults}&children=${children}`;

                return (
                  <article
                    key={room.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-emerald-deep/15 bg-white shadow-sm transition hover:shadow-lg"
                  >
                    {/* Room Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-soft">
                      <img
                        src={room.image}
                        alt={`${room.name} - ${hotelInfo.name}`}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 rounded-full bg-gold-warm px-3 py-1 text-xs font-bold text-charcoal shadow">
                        {room.badge}
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-lg bg-emerald-deep/90 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        {room.roomSize} • {room.bedType}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-editorial text-2xl font-bold text-emerald-deep">
                            {room.name}
                          </h3>
                          <p className="text-xs font-medium text-gold-warm">
                            {room.subtitle}
                          </p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-1 text-xs font-semibold text-emerald-deep">
                          <Users className="h-3.5 w-3.5" />
                          Maks {room.maxAdults} Dewasa
                          {room.maxChildren > 0
                            ? `, ${room.maxChildren} Anak`
                            : ""}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-soft">
                        {room.description}
                      </p>

                      {/* Facilities */}
                      <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-emerald-deep/10 pt-4 text-xs text-charcoal/85">
                        {room.facilities.map((fac) => (
                          <li key={fac} className="flex items-center gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-deep" />
                            <span>{fac}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Pricing & CTA */}
                      <div className="mt-auto pt-6">
                        <div className="rounded-xl bg-ivory p-4">
                          <div className="flex items-baseline justify-between">
                            <div>
                              <span className="text-xs text-slate-soft line-through">
                                {formatRupiah(room.otaPricePerNight)}
                              </span>
                              <div className="flex items-baseline gap-1">
                                <span className="text-xl font-bold text-emerald-deep">
                                  {formatRupiah(room.pricePerNight)}
                                </span>
                                <span className="text-xs text-slate-soft">
                                  / malam
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="block text-[11px] font-medium text-slate-soft">
                                Total ({effectiveNights} malam × {roomCount}{" "}
                                kamar)
                              </span>
                              <span className="text-base font-bold text-charcoal">
                                {formatRupiah(totalEstimate)}
                              </span>
                            </div>
                          </div>
                          <p className="mt-1.5 text-[11px] font-medium text-emerald-deep">
                            ✓ Sudah termasuk Free Sarapan diantar ke kamar
                          </p>
                        </div>

                        <Link
                          href={bookingHref}
                          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-deep px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-dark"
                        >
                          <span>Pesan Kamar Ini</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* FASILITAS UTAMA */}
      <section id="fasilitas" className="border-y border-emerald-deep/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-warm">
              Fasilitas Hotel • Hotel Facilities
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-emerald-deep sm:text-4xl">
              Kenyamanan Lengkap untuk Istirahat Anda
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hotelFacilities.map((fac, idx) => {
              const icons = [
                Wifi,
                Wind,
                Coffee,
                Car,
                Accessibility,
                Sparkles,
              ];
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={fac.name}
                  className="flex items-start gap-4 rounded-2xl border border-emerald-deep/10 bg-ivory p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-deep text-gold-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-charcoal">
                      {fac.name}
                    </h3>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-warm">
                      {fac.nameEn}
                    </p>
                    <p className="mt-1 text-sm text-slate-soft">{fac.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOKASI & LANDMARK TERDEKAT */}
      <section id="lokasi" className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-warm">
                  Lokasi Strategis • Strategic Location
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-bold text-emerald-deep sm:text-4xl">
                  Di Jantung Kota Taliwang
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-soft">
                  {hotelInfo.address}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-deep">
                  <Compass className="h-4 w-4 text-gold-warm" />
                  Landmark & Akses Terdekat
                </h3>
                <div className="divide-y divide-emerald-deep/10 rounded-2xl border border-emerald-deep/15 bg-white">
                  {nearbyLandmarks.map((lm) => (
                    <div
                      key={lm.name}
                      className="flex items-center justify-between gap-4 px-4 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-charcoal">
                          {lm.name}
                        </p>
                        <p className="text-xs text-slate-soft">
                          {lm.category} • {lm.travelTime}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-emerald-soft px-3 py-1 text-xs font-bold text-emerald-deep">
                        {lm.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${hotelInfo.coordinates.lat},${hotelInfo.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-deep bg-white px-5 py-2.5 text-sm font-semibold text-emerald-deep transition hover:bg-emerald-deep hover:text-white"
              >
                <MapPin className="h-4 w-4" />
                <span>Buka Petunjuk Arah di Google Maps</span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-emerald-deep/15 bg-white shadow-md">
                <iframe
                  title="Peta Lokasi Hotel Tubalong Syariah Taliwang"
                  src={`https://maps.google.com/maps?q=${hotelInfo.coordinates.lat},${hotelInfo.coordinates.lng}&z=16&output=embed`}
                  className="h-[380px] w-full border-0 sm:h-[430px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ULASAN TAMU */}
      <section id="ulasan" className="border-t border-emerald-deep/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-warm">
                Ulasan Tamu • Guest Reviews
              </span>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-emerald-deep sm:text-4xl">
                Dipercaya oleh Tamu Bisnis & Keluarga
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 rounded-2xl border border-gold-warm/40 bg-gold-muted px-4 py-2.5">
              <div className="flex items-center gap-1 text-gold-warm">
                <Star className="h-5 w-5 fill-gold-warm" />
                <span className="text-lg font-bold text-charcoal">
                  {hotelInfo.rating.toFixed(1)}
                </span>
              </div>
              <div className="text-xs text-slate-soft">
                <strong className="block text-charcoal">Google Maps Rating</strong>
                Berdasarkan {hotelInfo.reviewCount} ulasan tamu
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {guestReviews.map((rev) => (
              <blockquote
                key={rev.author}
                className="flex flex-col justify-between rounded-2xl border border-emerald-deep/10 bg-ivory p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-gold-warm text-gold-warm"
                        />
                      ))}
                    </div>
                    <span className="rounded-full bg-emerald-soft px-2.5 py-0.5 text-[11px] font-semibold text-emerald-deep">
                      {rev.tag}
                    </span>
                  </div>
                  <p className="mt-4 text-sm italic leading-relaxed text-charcoal/90">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-emerald-deep/10 pt-3">
                  <p className="text-sm font-bold text-emerald-deep">
                    {rev.author}
                  </p>
                  <p className="text-xs text-slate-soft">{rev.origin}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* KEBIJAKAN SYARIAH BANNER */}
      <section className="bg-emerald-soft py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-emerald-deep/20 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-deep text-gold-light">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-emerald-deep">
                  Komitmen Penginapan Syariah
                </h3>
                <p className="mt-0.5 text-sm text-slate-soft">
                  {hotelInfo.syariahPolicy}
                </p>
              </div>
            </div>
            <Link
              href="/#kamar"
              className="shrink-0 rounded-xl bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-dark"
            >
              Pilih Kamar
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
