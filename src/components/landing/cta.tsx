"use client";

import Link from "next/link";
import { ArrowRight, Bell, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container max-w-6xl mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-primary tracking-wide">COBA GRATIS SEKARANG</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.08] mb-6">
            Siap buat <span className="text-primary">gak lupa servis</span> lagi?
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
            Motor & mobil kamu butuh perhatian. Masalahnya, hidup terlalu sibuk buat inget jadwal servis. 
            Biar kami yang ingetin — daftar gratis, catat kendaraan, dan santai aja.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/register"
              className="group inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all active:scale-[0.97] shadow-lg shadow-primary/25 w-full sm:w-auto"
            >
              Daftar Gratis — 30 Detik
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-muted transition-all w-full sm:w-auto"
            >
              Lihat Cara Kerja
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { icon: Bell, text: "WA reminder gratis", desc: "otomatis & tanpa biaya" },
              { icon: ShieldCheck, text: "Data & WA aman", desc: "nggak disalah-gunakan" },
              { icon: CheckCircle2, text: "Motor + Mobil bebas", desc: "pantau semua dari 1 tempat" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card border border-border">
                <item.icon className="w-5 h-5 shrink-0 text-primary" />
                <div className="text-left">
                  <div className="text-xs font-bold text-foreground">{item.text}</div>
                  <div className="text-[10px] text-muted-foreground">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}