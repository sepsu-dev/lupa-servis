"use client";

import Link from "next/link";
import { ArrowRight, Bell, Wrench, CalendarCheck, ShieldCheck, AlertTriangle } from "lucide-react";
import { LupaServisIcon } from "@/components/lupa-servis-icon";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-40 w-[500px] h-[500px] rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-3xl" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
      </div>

      <div className="container max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-6">
              <AlertTriangle className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary tracking-wide">SUDAH LUPA BERAPA KALI?</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.08] mb-5">
              Jangan sampai{" "}
              <span className="text-primary">lupa servis</span>
              {" "}dan bikin motor/mobil{" "}
              <span className="text-primary">cepat rusak</span>!
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Sering lupa kapan terakhir servis motor atau mobil? Tenang, lupa.servis akan mengingatkan via WhatsApp. 
              Catat riwayat, atur jadwal, dan <strong className="text-foreground">lupakan catatan servis — biar kami yang ingatkan</strong>. Gratis.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 justify-center lg:justify-start">
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all active:scale-[0.97] w-full sm:w-auto shadow-lg shadow-primary/25"
              >
                Mulai Catat Servis
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-muted transition-all w-full sm:w-auto"
              >
                Cara Kerja
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                Gratis selamanya — <strong className="text-foreground">no card needed</strong>
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <strong className="text-foreground">WA reminder</strong> otomatis
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                Pantau motor & <strong className="text-foreground">mobil</strong> sekaligus
              </span>
            </div>
          </div>

          <div className="flex-shrink-0">
            <div className="relative w-[320px] sm:w-[380px]">
              <div className="relative rounded-2xl border border-border bg-card shadow-xl overflow-hidden">
                <div className="flex items-center justify-between px-5 pt-4 pb-2 border-b border-border bg-muted/20">
                  <div className="flex items-center gap-2">
                    <LupaServisIcon className="w-4 h-4 text-primary" size={16} />
                    <span className="text-[10px] font-bold text-foreground">lupa.servis</span>
                  </div>
                  <div className="relative">
                    <Bell className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div className="p-3 rounded-xl bg-muted/30 border border-border">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm">🏍️</div>
                        <div>
                          <p className="text-[11px] font-bold text-foreground">Honda Vario 150</p>
                          <p className="text-[8px] text-muted-foreground">B 1234 XYZ</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-green-50 border border-green-200 rounded-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        <span className="text-[7px] font-semibold text-green-700">Aktif</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] text-muted-foreground">
                        <span>1.250 km</span>
                        <span>Servis: 2.500 km</span>
                      </div>
                      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="w-[50%] h-full bg-primary rounded-full" />
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-sm">🚗</div>
                        <div>
                          <p className="text-[11px] font-bold text-foreground">Toyota Avanza</p>
                          <p className="text-[8px] text-muted-foreground">D 5678 ABC</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-red-50 border border-red-200 rounded-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        <span className="text-[7px] font-semibold text-red-700">Telat!</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] text-muted-foreground">
                        <span>12.500 km</span>
                        <span>Harusnya: 8.000 km</span>
                      </div>
                      <div className="w-full h-1.5 bg-red-100 rounded-full overflow-hidden">
                        <div className="w-[100%] h-full bg-red-500 rounded-full" />
                      </div>
                      <p className="text-[8px] font-bold text-red-600 flex items-center gap-1 mt-1">
                        <AlertTriangle size={8} />
                        Terlewat 4.500 km — segara servis!
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-4 py-2.5 flex items-center justify-between bg-muted/20 border-t border-border">
                  <span className="text-[8px] font-medium text-muted-foreground">2 kendaraan dipantau</span>
                  <span className="text-[8px] font-bold text-primary flex items-center gap-1">
                    <ShieldCheck className="w-2.5 h-2.5" />
                    WA reminder aktif
                  </span>
                </div>
              </div>

              <div className="absolute -top-3 -right-3 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 animate-pulse">
                <Bell className="w-3 h-3" />
                INGATAN OTOMATIS
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}