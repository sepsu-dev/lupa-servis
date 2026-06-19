"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const freeFeatures = [
  "1 landing page gratis",
  "Subdomain warungpage.my.id",
  "Tombol WhatsApp",
  "Daftar menu & jam buka",
  "Statistik kunjungan",
  "Update konten kapan saja",
  "Desain responsif",
  "Dukungan 24/7",
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-5">
            <span className="text-xs font-semibold text-primary">HARGA</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Gratis{" "}
            <span className="text-primary">selamanya</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-md mx-auto text-sm">
            Tidak ada biaya. Semua fitur bisa kamu akses gratis penuh.
          </p>
        </div>

        <div className="max-w-sm mx-auto">
          <div className="rounded-2xl border-2 border-primary/20 bg-card p-8 shadow-sm relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-primary/5" />

            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 text-primary text-[10px] font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              GRATIS
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold text-foreground tracking-tight">Rp 0</span>
                <span className="text-sm text-muted-foreground">/selamanya</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Tanpa kartu kredit</p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {freeFeatures.map((f, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/register"
              className="block text-center py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-all active:scale-[0.98] shadow-sm"
            >
              Buat Landing Page Gratis
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}