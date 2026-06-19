"use client";

import Link from "next/link";
import { LupaServisIcon } from "@/components/lupa-servis-icon";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <LupaServisIcon className="w-5 h-5 text-primary group-hover:scale-105 transition-transform" size={20} />
            <div className="flex items-baseline gap-0.5">
              <span className="text-sm font-black text-foreground tracking-tight">lupa</span>
              <span className="text-sm font-bold text-primary">.servis</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-[13px] font-semibold text-muted-foreground hover:text-foreground transition-colors">
              Fitur
            </Link>
            <Link href="/#how-it-works" className="text-[13px] font-semibold text-muted-foreground hover:text-foreground transition-colors">
              Cara Kerja
            </Link>
            <Link href="/#faq" className="text-[13px] font-semibold text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </Link>
            <Link href="/pusat-bantuan" className="text-[13px] font-semibold text-muted-foreground hover:text-foreground transition-colors">
              Bantuan
            </Link>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border-2 border-border text-[13px] font-bold text-foreground hover:bg-muted hover:border-primary/30 transition-all"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-gradient-to-br from-primary to-primary/90 text-primary-foreground text-[13px] font-bold hover:shadow-lg hover:shadow-primary/25 transition-all active:scale-[0.97]"
            >
              Daftar Gratis
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-border hover:bg-muted transition-colors"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl">
          <div className="container max-w-6xl mx-auto px-6 py-6 space-y-4">
            <nav className="flex flex-col gap-1">
              <Link
                href="/#features"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              >
                Fitur
              </Link>
              <Link
                href="/#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              >
                Cara Kerja
              </Link>
              <Link
                href="/#faq"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              >
                FAQ
              </Link>
              <Link
                href="/pusat-bantuan"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              >
                Bantuan
              </Link>
            </nav>
            <div className="flex flex-col gap-3 pt-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-5 py-3 rounded-xl border-2 border-border text-sm font-bold text-foreground hover:bg-muted transition-colors"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-5 py-3 rounded-xl bg-gradient-to-br from-primary to-primary/90 text-primary-foreground text-sm font-bold hover:shadow-lg hover:shadow-primary/25 transition-all"
              >
                Daftar Gratis
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}