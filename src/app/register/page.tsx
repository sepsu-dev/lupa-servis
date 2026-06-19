"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, ArrowLeft, Eye, EyeOff, CheckCircle2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: implementasi register
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/[0.02] blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-primary/[0.02] blur-3xl" />
      </div>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">LS</span>
            </div>
            <span className="text-sm font-bold text-foreground">lupa.servis</span>
          </Link>
          <h1 className="text-2xl font-bold text-foreground mb-2">Daftar Gratis</h1>
          <p className="text-sm text-muted-foreground">
            Catat kendaraan Anda dan kami ingatkan jadwal servis via WhatsApp — gratis!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-xs font-semibold text-foreground mb-1.5">
              Nama Lengkap
            </label>
            <input
              id="name"
              type="text"
              placeholder="Masukkan nama Anda"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-shadow"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-foreground mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="contoh@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-shadow"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-semibold text-foreground mb-1.5">
              Nomor WhatsApp
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="0812xxxxxxx"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-shadow"
            />
            <p className="text-[10px] text-muted-foreground mt-1.5">
              Digunakan untuk kirim pengingat servis via WhatsApp. Aman & nggak akan disalahgunakan.
            </p>
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-foreground mb-1.5">
              Kata Sandi
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Minimal 6 karakter"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                minLength={6}
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-shadow pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all active:scale-[0.99] shadow-lg shadow-primary/20"
          >
            Daftar Gratis
          </button>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-green-500" />
            Gratis selamanya
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-green-500" />
            Nggak perlu CC
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-green-500" />
            WA reminder otomatis
          </span>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Masuk
            </Link>
          </p>
        </div>

        <div className="mt-8 p-4 rounded-xl bg-muted/30 border border-border">
          <div className="flex items-center gap-2.5">
            <Bell className="w-4 h-4 text-primary shrink-0" />
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Setelah daftar, langsung catat kendaraan dan atur jadwal servis.</strong>{" "}
              Kami otomatis kirim pengingat via WA pas waktunya servis. Nggak bakal lupa lagi!
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-3 h-3" />
            Kembali ke Beranda
          </Link>
        </div>

        <p className="mt-6 text-[10px] text-muted-foreground text-center leading-relaxed">
          Dengan mendaftar, Anda menyetujui{" "}
          <Link href="/syarat-ketentuan" className="text-primary hover:underline">Syarat & Ketentuan</Link> dan{" "}
          <Link href="/kebijakan-privasi" className="text-primary hover:underline">Kebijakan Privasi</Link> kami.
        </p>
      </div>
    </div>
  );
}