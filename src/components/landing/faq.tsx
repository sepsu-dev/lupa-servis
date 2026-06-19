"use client";

import { HelpCircle, ChevronDown, AlertTriangle } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    q: "Serius gratis? Nggak ada biaya tersembunyi?",
    a: "Serius! Lupa.servis gratis selamanya. Nggak ada biaya langganan, nggak ada fitur premium, nggak perlu kartu kredit. Semua fitur — termasuk notifikasi WhatsApp — bisa dipakai gratis tanpa batas. Kalau pun ada biaya, itu dari pulsa/paket data kamu buat buka webnya doang."
  },
  {
    q: "Gimana caranya biar nggak lupa servis lagi?",
    a: "Simple: daftar, tambah kendaraan, atur jadwal servis. Setelah itu tinggal santai. Kami yang bakal kirim pengingat lewat WhatsApp ketika jadwal servis udah deket. Nggak perlu mikir, nggak perlu catat manual di notes HP lagi."
  },
  {
    q: "Motor & mobil saya aman ga datanya?",
    a: "Aman banget. Data kendaraan dan nomor WhatsApp kamu terenkripsi dan cuma kamu yang bisa akses. Kami nggak share data ke siapa pun. Nomor WhatsApp juga cuma dipakai buat kirim pengingat servis — bukan buat spam atau dijual."
  },
  {
    q: "Bisa untuk berapa kendaraan?",
    a: "Nggak ada batasan! Mau punya 2 motor + 1 mobil sekaligus? Bisa semua. Masing-masing punya catatan servis, jadwal, dan notifikasi sendiri. Pantau semuanya dari satu dashboard."
  },
  {
    q: "Gimana caranya catat servis?",
    a: "Setelah tambah kendaraan, tinggal klik 'Catat Servis Baru'. Isi tanggal servis, jenis servis (ganti oli, ganti ban, servis rutin, dll), bengkel, biaya, dan KM. Abis itu sistem otomatis hitung jadwal servis berikutnya. Gampang banget."
  },
  {
    q: "Kalau servisnya telat, gimana?",
    a: "Nggak masalah, yang penting kamu catat dulu kendaraannya. Notifikasi bakal terus dikirim via WA sampai kamu mencatat servis baru. Plus dashboard bakal nunjukin tanda merah biar kamu makin sadar harus servis."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/[0.015] blur-3xl" />
      </div>

      <div className="container max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-5">
              <HelpCircle className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary tracking-wide">FAQ</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.12] mb-4">
              Masih ragu?{" "}
              <span className="text-primary">Jawabannya di sini</span>
            </h2>
            <p className="text-base text-muted-foreground">
              Punya pertanyaan lain?{" "}
              <Link href="/pusat-bantuan" className="text-primary font-semibold hover:underline">
                Kunjungi Pusat Bantuan
              </Link>
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-xl bg-card border border-border overflow-hidden transition-all hover:border-primary/20 [&[open]>summary>svg]:rotate-180"
              >
                <summary className="flex items-start gap-4 p-5 cursor-pointer hover:bg-muted/30 transition-colors list-none">
                  <div className="w-6 h-6 rounded-lg bg-primary/5 flex items-center justify-center shrink-0 mt-0.5">
                    <HelpCircle className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="flex-1 text-sm font-semibold text-foreground leading-snug pt-0.5">
                    {faq.q}
                  </span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 mt-1 transition-transform duration-200" />
                </summary>
                <div className="px-5 pb-5 pl-[60px]">
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}