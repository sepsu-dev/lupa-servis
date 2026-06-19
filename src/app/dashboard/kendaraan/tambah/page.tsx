"use client";

import { ArrowLeft, Car, Calculator, Wrench } from "lucide-react";
import Link from "next/link";

export default function TambahKendaraanPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/kendaraan"
          className="p-2 hover:bg-muted rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Tambah Kendaraan</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Catat kendaraan baru untuk mulai pantau jadwal servis
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="rounded-xl bg-card border border-border p-6">
        <form className="space-y-5">
          {/* Nama Kendaraan */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Nama Kendaraan
            </label>
            <input
              type="text"
              placeholder="Contoh: Honda Vario 150"
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {/* Plat Nomor */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Plat Nomor
            </label>
            <input
              type="text"
              placeholder="Contoh: B 1234 XYZ"
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {/* Tipe Kendaraan */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Tipe Kendaraan
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center gap-3 p-3 rounded-xl border border-border bg-background hover:bg-muted/30 transition-colors cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input type="radio" name="type" value="motor" defaultChecked className="accent-primary" />
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  🏍️ Motor
                </span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl border border-border bg-background hover:bg-muted/30 transition-colors cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input type="radio" name="type" value="mobil" className="accent-primary" />
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  🚗 Mobil
                </span>
              </label>
            </div>
          </div>

          {/* KM Saat Ini */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              KM Saat Ini
            </label>
            <div className="relative">
              <Calculator className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="number"
                placeholder="0"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          {/* Interval Servis */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Interval Servis (km)
            </label>
            <div className="relative">
              <Wrench className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="number"
                placeholder="Contoh: 2500"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <Link
              href="/dashboard/kendaraan"
              className="flex-1 flex items-center justify-center py-2.5 rounded-xl border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Batal
            </Link>
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
            >
              <Car className="w-4 h-4" />
              Simpan Kendaraan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}