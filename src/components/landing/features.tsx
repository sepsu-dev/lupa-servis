"use client";

import { Bell, CalendarCheck, Wrench, Clock, Smartphone, ShieldCheck, Zap, Brain, AlertTriangle } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Ga bakal lupa jadwal lagi",
    description: "Sistem otomatis hitung kapan servis berikutnya. Anda tinggal catat sekali, kami ingatkan terus via WhatsApp. Lupakan catatan servis, biar kami yang urus.",
  },
  {
    icon: Bell,
    title: "Pengingat WA Otomatis",
    description: "Nggak perlu buka aplikasi tiap hari. WA akan kirim notifikasi otomatis pas waktunya servis. No more missed service schedules!",
  },
  {
    icon: Wrench,
    title: "Motor & Mobil dalam 1 tempat",
    description: "Punya motor sekaligus mobil? Pantau semuanya dari satu dashboard. Setiap jadwal servis, setiap riwayat perawatan — semua rapi.",
  },
  {
    icon: AlertTriangle,
    title: "Deteksi Servis Terlewat",
    description: "Kalau kilometer sudah lewat dari jadwal, dashboard langsung kasih tanda merah. Plus WA reminder makin sering biar cepet sadar.",
  },
  {
    icon: Smartphone,
    title: "Buka dari HP, di mana aja",
    description: "Nggak perlu install aplikasi. Buka browser, login, langsung lihat jadwal servis. Mau di bengkel, di rumah, atau di jalan — tetep pantau.",
  },
  {
    icon: ShieldCheck,
    title: "Privasi Nomor WA Terjaga",
    description: "Nomor WhatsApp Anda cuma dipakai buat kirim pengingat servis. Nggak kami share, nggak kami spam, nggak buat yang lain-lain. Aman.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-primary/[0.02] blur-3xl" />
      </div>

      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-5">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-primary tracking-wide">FITUR</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.12] mb-4">
            Kok bisa sih lupa servis mulu?{" "}
            <span className="text-primary">Pakai ini aja</span>
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Lupa servis itu wajar. Tapi kendaraan rusak karena telat servis? Nggak perlu sampe kejadian. 
            Cukup catat sekali, kami ingatkan tiap kali waktunya servis — via WhatsApp, gratis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl bg-card border border-border p-6 transition-all hover:shadow-md hover:border-primary/20"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2.5">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-card border border-border p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "Gratis", label: "Selamanya, ga ada duit-duit" },
              { value: "Unlimited", label: "Motor + Mobil, bebas" },
              { value: "WA Notif", label: "Otomatis, ga perlu setting" },
              { value: "100%", label: "Data & WA aman" },
            ].map((stat) => (
              <div key={stat.value}>
                <div className="text-xl md:text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}