"use client";

import { Bell, Plus, ClipboardList, Smartphone, Repeat, CheckCircle2, AlertTriangle } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: Plus,
    title: "Daftar Gratis — 30 detik",
    description: "Buat akun pakai nama, email, dan nomor WA. Nggak perlu kartu kredit, nggak ada biaya apapun. Gratis selamanya.",
  },
  {
    number: "2",
    icon: ClipboardList,
    title: "Tambah Kendaraan & Catat Jadwal",
    description: "Masukkan nama motor/mobil, plat nomor, KM terakhir, dan kapan harus servis lagi. Beres — selanjutnya biar kami yang ingatkan.",
  },
  {
    number: "3",
    icon: Bell,
    title: "Dapatkan WA Reminder Otomatis",
    description: "Pas udah mendekati jadwal servis, kami kirim notifikasi ke WhatsApp. Nggak perlu mikir, nggak bakal lupa.",
  },
  {
    number: "4",
    icon: Repeat,
    title: "Servis, Catat Lagi, Tenang Terus",
    description: "Abis servis tinggal catat lagi di dashboard. Sistem otomatis hitung jadwal berikutnya. Repeat — kendaraan tetap sehat, Anda tetap santai.",
  },
];

export function Demo() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-3xl" />
      </div>

      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-5">
            <Smartphone className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-primary tracking-wide">CARA KERJA</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.12] mb-4">
            Cuma butuh <span className="text-primary">4 langkah</span> —{" "}
            <span className="text-muted-foreground">sisanya biar kami yang ingatkan</span>
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Nggak perlu ribet catat jadwal di HP notes atau sticky notes di kulkas. Daftar gratis, catat kendaraan, 
            dan nikmati hidup tanpa khawatir lupa servis lagi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-border flex items-center justify-center">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center shadow-lg">
                  {step.number}
                </div>
              </div>
              <h3 className="text-base font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-2xl bg-card border border-border p-8 md:p-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 mb-4">
                <AlertTriangle className="w-3 h-3 text-amber-600" />
                <span className="text-[10px] font-semibold text-amber-700">UDAH LUPA LAGI?</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
                Lupa servis itu bahaya buat kendaraan
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
                Oli nggak diganti? Filter kotor? Kampas rem aus? Semua itu bisa dicegah kalau servis tepat waktu. 
                Masalahnya cuma satu: <strong className="text-foreground">Anda lupa jadwalnya</strong>. 
                Makanya kami bikin lupa.servis — biar Anda nggak lupa lagi.
              </p>
            </div>
            <div className="flex-shrink-0 grid grid-cols-2 gap-4">
              {[
                { emoji: "🚀", text: "Daftar < 30 detik" },
                { emoji: "🔔", text: "WA reminder otomatis" },
                { emoji: "📱", text: "Buka dari HP doang" },
                { emoji: "♾️", text: "Motor & Mobil unlimited" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-muted/30 border border-border">
                  <span className="text-base">{item.emoji}</span>
                  <span className="text-[11px] font-semibold text-foreground" dangerouslySetInnerHTML={{ __html: item.text }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}