"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Coffee,
  ExternalLink,
  MessageCircle,
  Printer,
  ShieldCheck,
  Users,
} from "lucide-react";
import { formatRupiah, hotelInfo, rooms } from "@/data/hotel";
import {
  addDaysISO,
  calculateNights,
  formatDateIndo,
  generateBookingRef,
  getTodayISO,
} from "@/lib/booking";

export function BookingClient() {
  const searchParams = useSearchParams();

  const today = useMemo(() => getTodayISO(), []);
  const defaultCheckOut = useMemo(() => addDaysISO(today, 1), [today]);

  const initialRoomId = searchParams.get("room") || rooms[0].id;
  const validInitialRoom =
    rooms.find((r) => r.id === initialRoomId)?.id || rooms[0].id;

  const [selectedRoomId, setSelectedRoomId] = useState<string>(validInitialRoom);
  const [checkIn, setCheckIn] = useState<string>(
    searchParams.get("checkIn") || today
  );
  const [checkOut, setCheckOut] = useState<string>(
    searchParams.get("checkOut") || defaultCheckOut
  );
  const [roomCount, setRoomCount] = useState<number>(
    Math.max(1, Number(searchParams.get("rooms")) || 1)
  );
  const [adults, setAdults] = useState<number>(
    Math.max(1, Number(searchParams.get("adults")) || 2)
  );
  const [children, setChildren] = useState<number>(
    Math.max(0, Number(searchParams.get("children")) || 0)
  );

  // Guest form state
  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [arrivalTime, setArrivalTime] = useState("14.00 - 17.00 WITA");
  const [notes, setNotes] = useState("");
  const [syariahAgreed, setSyariahAgreed] = useState(false);
  const [formError, setFormError] = useState("");

  // Confirmation state
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>("");

  const selectedRoom =
    rooms.find((r) => r.id === selectedRoomId) || rooms[0];

  const nights = calculateNights(checkIn, checkOut);
  const effectiveNights = nights > 0 ? nights : 1;
  const totalCost = selectedRoom.pricePerNight * effectiveNights * roomCount;
  const totalOtaCost =
    selectedRoom.otaPricePerNight * effectiveNights * roomCount;
  const savings = Math.max(0, totalOtaCost - totalCost);

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    if (val >= checkOut) {
      setCheckOut(addDaysISO(val, 1));
    }
  };

  const buildWhatsAppMessage = (refCode: string) => {
    const lines = [
      `Assalamu'alaikum Admin ${hotelInfo.name},`,
      `Saya ingin melakukan *Direct Booking* dengan rincian berikut:`,
      ``,
      `*Kode Referensi:* ${refCode}`,
      `*Tipe Kamar:* ${selectedRoom.name} (${roomCount} Kamar)`,
      `*Check-in:* ${formatDateIndo(checkIn)} (mulai 13.30 WITA)`,
      `*Check-out:* ${formatDateIndo(checkOut)} (maks 12.30 WITA)`,
      `*Durasi:* ${effectiveNights} Malam`,
      `*Jumlah Tamu:* ${adults} Dewasa${children > 0 ? `, ${children} Anak` : ""}`,
      `*Estimasi Total:* ${formatRupiah(totalCost)} (Termasuk Free Sarapan ke kamar)`,
      ``,
      `*Data Tamu:*`,
      `- Nama Lengkap: ${fullName.trim()}`,
      `- No. WhatsApp: ${whatsapp.trim()}`,
      ...(email.trim() ? [`- Email: ${email.trim()}`] : []),
      `- Perkiraan Jam Tiba: ${arrivalTime}`,
      ...(notes.trim() ? [`- Catatan Khusus: ${notes.trim()}`] : []),
      ``,
      `Saya menyetujui kebijakan Syariah Hotel Tubalong (pasangan wajib menunjukkan dokumen pernikahan sah saat check-in).`,
      `Mohon konfirmasi ketersediaan kamar. Terima kasih.`,
    ];
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nights <= 0) {
      setFormError("Tanggal check-out harus minimal 1 malam setelah check-in.");
      return;
    }
    if (!fullName.trim() || !whatsapp.trim()) {
      setFormError("Mohon lengkapi Nama Lengkap dan Nomor WhatsApp aktif Anda.");
      return;
    }
    if (!syariahAgreed) {
      setFormError(
        "Anda harus menyetujui kebijakan penginapan syariah sebelum melanjutkan."
      );
      return;
    }

    setFormError("");
    const refCode = generateBookingRef();
    const message = buildWhatsAppMessage(refCode);
    const url = `https://wa.me/${hotelInfo.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setBookingRef(refCode);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="flex-1 bg-ivory py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <div className="no-print mb-6">
          <Link
            href="/#kamar"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-deep hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Pilihan Kamar</span>
          </Link>
        </div>

        {/* Header */}
        <div className="no-print mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-warm">
            Direct Booking Checkout
          </span>
          <h1 className="mt-1 font-editorial text-3xl font-bold text-emerald-deep sm:text-4xl">
            Konfirmasi Pemesanan Langsung
          </h1>
          <p className="mt-2 text-sm text-slate-soft">
            Isi data diri Anda untuk mendapatkan kode pra-reservasi resmi dan
            terhubung langsung dengan resepsionis {hotelInfo.name}.
          </p>
        </div>

        {/* SUCCESS / PRE-RESERVATION PROOF VIEW */}
        {bookingRef ? (
          <div className="mx-auto max-w-3xl rounded-2xl border-2 border-emerald-deep/25 bg-white p-6 shadow-lg sm:p-10">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-emerald-deep/15 pb-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-soft text-emerald-deep">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-warm">
                    Bukti Pra-Reservasi
                  </span>
                  <h2 className="font-editorial text-2xl font-bold text-emerald-deep sm:text-3xl">
                    {bookingRef}
                  </h2>
                </div>
              </div>

              <div className="no-print flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-deep/25 bg-ivory px-3.5 py-2 text-xs font-semibold text-emerald-deep hover:bg-emerald-soft"
                >
                  <Printer className="h-4 w-4" />
                  <span>Cetak / Simpan PDF</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-deep px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Buka WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="space-y-3 text-sm">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-soft">
                  Detail Menginap
                </h3>
                <div className="rounded-xl bg-ivory p-4 space-y-2">
                  <p>
                    <span className="text-slate-soft">Hotel:</span>{" "}
                    <strong className="text-charcoal">{hotelInfo.name}</strong>
                  </p>
                  <p>
                    <span className="text-slate-soft">Tipe Kamar:</span>{" "}
                    <strong className="text-emerald-deep">
                      {selectedRoom.name} ({roomCount} Kamar)
                    </strong>
                  </p>
                  <p>
                    <span className="text-slate-soft">Check-in:</span>{" "}
                    <strong>{formatDateIndo(checkIn)}</strong> (
                    {hotelInfo.checkInWindow})
                  </p>
                  <p>
                    <span className="text-slate-soft">Check-out:</span>{" "}
                    <strong>{formatDateIndo(checkOut)}</strong> (
                    {hotelInfo.checkOutWindow})
                  </p>
                  <p>
                    <span className="text-slate-soft">Durasi & Tamu:</span>{" "}
                    <strong>
                      {effectiveNights} Malam • {adults} Dewasa
                      {children > 0 ? `, ${children} Anak` : ""}
                    </strong>
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-soft">
                  Data Pemesan & Biaya
                </h3>
                <div className="rounded-xl bg-ivory p-4 space-y-2">
                  <p>
                    <span className="text-slate-soft">Nama Tamu:</span>{" "}
                    <strong>{fullName}</strong>
                  </p>
                  <p>
                    <span className="text-slate-soft">WhatsApp:</span>{" "}
                    <strong>{whatsapp}</strong>
                  </p>
                  {email && (
                    <p>
                      <span className="text-slate-soft">Email:</span>{" "}
                      <strong>{email}</strong>
                    </p>
                  )}
                  <p>
                    <span className="text-slate-soft">Perkiraan Tiba:</span>{" "}
                    <strong>{arrivalTime}</strong>
                  </p>
                  {notes && (
                    <p>
                      <span className="text-slate-soft">Catatan:</span>{" "}
                      <span>{notes}</span>
                    </p>
                  )}
                  <div className="border-t border-emerald-deep/15 pt-2">
                    <p className="text-xs text-emerald-deep font-medium">
                      ✓ Termasuk Free Sarapan diantar ke kamar
                    </p>
                    <p className="mt-1 text-lg font-bold text-emerald-deep">
                      Estimasi Total: {formatRupiah(totalCost)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-gold-warm/40 bg-gold-muted p-4 text-xs leading-relaxed text-charcoal">
              <strong className="block text-emerald-deep">
                Langkah Selanjutnya:
              </strong>
              Silakan kirimkan pesan WhatsApp yang sudah disiapkan ke resepsionis
              kami ({hotelInfo.whatsappDisplay}) untuk konfirmasi ketersediaan
              final. Simpan atau screenshot halaman ini sebagai bukti
              pra-reservasi saat tiba di hotel.
            </div>

            <div className="no-print mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setBookingRef(null)}
                className="text-sm font-semibold text-emerald-deep hover:underline"
              >
                ← Ubah Data Pemesanan
              </button>
              <Link
                href="/"
                className="rounded-xl border border-emerald-deep/20 px-4 py-2 text-sm font-semibold text-charcoal hover:bg-ivory"
              >
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        ) : (
          /* CHECKOUT GRID */
          <div className="grid gap-8 lg:grid-cols-12">
            {/* LEFT: GUEST FORM */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-2xl border border-emerald-deep/15 bg-white p-6 shadow-sm sm:p-8"
              >
                <h2 className="font-editorial text-2xl font-bold text-emerald-deep">
                  Data Tamu & Preferensi Menginap
                </h2>

                {/* Editable Stay Details */}
                <div className="grid gap-4 rounded-xl bg-ivory p-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="roomSelect"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-soft"
                    >
                      Tipe Kamar
                    </label>
                    <select
                      id="roomSelect"
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-semibold text-charcoal focus:border-emerald-deep focus:outline-none"
                    >
                      {rooms.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name} — {formatRupiah(r.pricePerNight)}/malam
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bookingCheckIn"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-soft"
                    >
                      Check-in
                    </label>
                    <input
                      id="bookingCheckIn"
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => handleCheckInChange(e.target.value)}
                      className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="bookingCheckOut"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-soft"
                    >
                      Check-out
                    </label>
                    <input
                      id="bookingCheckOut"
                      type="date"
                      min={addDaysISO(checkIn, 1)}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="bookingRooms"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-soft"
                    >
                      Jumlah Kamar
                    </label>
                    <select
                      id="bookingRooms"
                      value={roomCount}
                      onChange={(e) => setRoomCount(Number(e.target.value))}
                      className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} Kamar
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label
                        htmlFor="bookingAdults"
                        className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-soft"
                      >
                        Dewasa
                      </label>
                      <select
                        id="bookingAdults"
                        value={adults}
                        onChange={(e) => setAdults(Number(e.target.value))}
                        className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none"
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
                        htmlFor="bookingChildren"
                        className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-soft"
                      >
                        Anak
                      </label>
                      <select
                        id="bookingChildren"
                        value={children}
                        onChange={(e) => setChildren(Number(e.target.value))}
                        className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-medium text-charcoal focus:border-emerald-deep focus:outline-none"
                      >
                        {[0, 1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Guest Info Inputs */}
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-sm font-semibold text-charcoal"
                    >
                      Nama Lengkap <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Contoh: Ahmad Fauzi"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-emerald-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                      required
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="mb-1.5 block text-sm font-semibold text-charcoal"
                      >
                        Nomor WhatsApp Aktif{" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="whatsapp"
                        type="tel"
                        placeholder="0812-xxxx-xxxx"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-emerald-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-semibold text-charcoal"
                      >
                        Email <span className="text-xs font-normal text-slate-soft">(Opsional)</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="nama@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-emerald-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="arrivalTime"
                      className="mb-1.5 block text-sm font-semibold text-charcoal"
                    >
                      Perkiraan Jam Kedatangan
                    </label>
                    <select
                      id="arrivalTime"
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-emerald-deep focus:bg-white focus:outline-none"
                    >
                      <option value="13.30 - 15.00 WITA">13.30 – 15.00 WITA (Awal Check-in)</option>
                      <option value="14.00 - 17.00 WITA">14.00 – 17.00 WITA (Sore)</option>
                      <option value="17.00 - 20.00 WITA">17.00 – 20.00 WITA (Malam)</option>
                      <option value="20.00 - 22.00 WITA">20.00 – 22.00 WITA (Check-in Malam)</option>
                      <option value="Di luar jam standar (konfirmasi di catatan)">
                        Di luar jam standar (tulis di catatan)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-1.5 block text-sm font-semibold text-charcoal"
                    >
                      Catatan Tambahan{" "}
                      <span className="text-xs font-normal text-slate-soft">
                        (Opsional)
                      </span>
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Contoh: Mohon kamar di lantai bawah / aksesibel disabilitas, atau permintaan early check-in."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-emerald-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                    />
                  </div>
                </div>

                {/* Syariah Agreement Checkbox */}
                <div className="rounded-xl border border-emerald-deep/20 bg-emerald-soft/70 p-4">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={syariahAgreed}
                      onChange={(e) => setSyariahAgreed(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-emerald-deep text-emerald-deep focus:ring-emerald-deep"
                    />
                    <span className="text-xs leading-relaxed text-charcoal sm:text-sm">
                      <strong>Persetujuan Kebijakan Syariah:</strong> Saya
                      memahami bahwa hotel ini menerapkan prinsip syariah
                      (pasangan wajib menunjukkan dokumen pernikahan sah saat
                      check-in).
                    </span>
                  </label>
                </div>

                {formError && (
                  <p className="rounded-lg bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-deep px-6 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-emerald-dark"
                >
                  <MessageCircle className="h-5 w-5 text-gold-light" />
                  <span>Konfirmasi Booking via WhatsApp</span>
                </button>
              </form>
            </div>

            {/* RIGHT: SUMMARY CARD */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 space-y-5 rounded-2xl border border-emerald-deep/15 bg-white p-6 shadow-sm">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={selectedRoom.image}
                    alt={selectedRoom.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div>
                  <span className="inline-block rounded-full bg-gold-muted px-3 py-0.5 text-[11px] font-bold text-gold-warm">
                    {selectedRoom.badge}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-bold text-emerald-deep">
                    {selectedRoom.name}
                  </h3>
                  <p className="text-xs text-slate-soft">
                    {selectedRoom.roomSize} • {selectedRoom.bedType}
                  </p>
                </div>

                <div className="space-y-2.5 border-y border-emerald-deep/10 py-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-soft">
                      <Calendar className="h-4 w-4 text-emerald-deep" />
                      Check-in
                    </span>
                    <strong className="text-charcoal">
                      {formatDateIndo(checkIn)}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-soft">
                      <Calendar className="h-4 w-4 text-emerald-deep" />
                      Check-out
                    </span>
                    <strong className="text-charcoal">
                      {formatDateIndo(checkOut)}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-soft">
                      <Users className="h-4 w-4 text-emerald-deep" />
                      Tamu & Kamar
                    </span>
                    <strong className="text-charcoal">
                      {roomCount} Kamar • {adults} Dewasa
                      {children > 0 ? `, ${children} Anak` : ""}
                    </strong>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-soft">
                    <span>
                      {formatRupiah(selectedRoom.pricePerNight)} ×{" "}
                      {effectiveNights} malam × {roomCount} kamar
                    </span>
                    <span>{formatRupiah(totalCost)}</span>
                  </div>
                  <div className="flex items-center justify-between text-emerald-deep">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Coffee className="h-4 w-4" />
                      Sarapan (Diantar ke Kamar)
                    </span>
                    <span className="font-bold">GRATIS</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-xs font-medium text-gold-warm">
                      <span>Hemat dibanding aplikasi OTA</span>
                      <span>-{formatRupiah(savings)}</span>
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-ivory p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-charcoal">
                      Estimasi Total Biaya
                    </span>
                    <span className="text-2xl font-bold text-emerald-deep">
                      {formatRupiah(totalCost)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-soft">
                    Pembayaran dilakukan langsung saat konfirmasi / check-in di
                    resepsionis.
                  </p>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-soft">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" />
                  <span>
                    Check-in {hotelInfo.checkInWindow} • Check-out{" "}
                    {hotelInfo.checkOutWindow}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
