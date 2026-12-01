import React, { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingClient } from "@/components/BookingClient";

export default function BookingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center bg-ivory py-24 text-sm text-slate-soft">
            Memuat rincian pemesanan...
          </div>
        }
      >
        <BookingClient />
      </Suspense>
      <Footer />
    </div>
  );
}
