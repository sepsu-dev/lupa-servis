"use client";

import Link from "next/link";
import { LupaServisIcon } from "@/components/lupa-servis-icon";
import { Bell, Wrench, Heart } from "lucide-react";

const footerLinks = [
  {
    title: "Fitur",
    links: [
      { label: "Notifikasi WA", href: "/#features" },
      { label: "Catat Servis", href: "/#features" },
      { label: "Dashboard", href: "/#how-it-works" },
      { label: "Multi Kendaraan", href: "/#features" },
    ],
  },
  {
    title: "Bantuan",
    links: [
      { label: "Pusat Bantuan", href: "/pusat-bantuan" },
      { label: "FAQ", href: "/#faq" },
      { label: "Cara Kerja", href: "/#how-it-works" },
      { label: "Hubungi Kami", href: "mailto:support@lupa.servis" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Kebijakan Privasi", href: "/kebijakan-privasi" },
      { label: "Syarat & Ketentuan", href: "/syarat-ketentuan" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-background">
      {/* Decorative top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
              <LupaServisIcon className="w-5 h-5 text-primary group-hover:scale-105 transition-transform" size={20} />
              <div className="flex items-baseline gap-0.5">
                <span className="text-sm font-black text-foreground tracking-tight">lupa</span>
                <span className="text-sm font-bold text-primary">.servis</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mb-5">
              Catat servis kendaraan, atur jadwal, dan dapatkan notifikasi WhatsApp otomatis. Gratis selamanya.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/5 border border-primary/10">
                <Bell className="w-3 h-3 text-primary" />
                <span className="text-[10px] font-semibold text-primary">Notif WA Aktif</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 border border-green-200">
                <Wrench className="w-3 h-3 text-green-600" />
                <span className="text-[10px] font-semibold text-green-700">Gratis</span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-4">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/70">
            &copy; {new Date().getFullYear()} lupa.servis. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/60 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for vehicle owners
          </p>
        </div>
      </div>
    </footer>
  );
}