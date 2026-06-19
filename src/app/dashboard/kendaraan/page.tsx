"use client";

import { Plus, ChevronRight, AlertTriangle } from "lucide-react";
import Link from "next/link";

const vehicles = [
  {
    id: 1,
    name: "Honda Vario 150",
    plate: "B 1234 XYZ",
    type: "motor",
    currentKm: 1250,
    nextServiceKm: 2500,
    status: "baik",
    icon: "🏍️",
  },
  {
    id: 2,
    name: "Toyota Avanza",
    plate: "D 5678 ABC",
    type: "mobil",
    currentKm: 12500,
    nextServiceKm: 8000,
    status: "telat",
    icon: "🚗",
  },
];

export default function KendaraanPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">Kendaraan</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Kelola daftar kendaraan Anda
          </p>
        </div>
        <Link
          href="/dashboard/kendaraan/tambah"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
        >
          <Plus className="w-3.5 h-3.5" />
          Tambah Kendaraan
        </Link>
      </div>

      {/* Daftar Kendaraan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vehicles.map((v) => (
          <div
            key={v.id}
            className="rounded-xl bg-card border border-border p-5 transition-all hover:shadow-md hover:border-primary/20"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-lg">
                  {v.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">{v.name}</h3>
                  <p className="text-[11px] text-muted-foreground">{v.plate}</p>
                </div>
              </div>
              <div
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-semibold ${
                  v.status === "telat"
                    ? "bg-red-50 border-red-200 text-red-700"
                    : "bg-green-50 border-green-200 text-green-700"
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${v.status === "telat" ? "bg-red-500" : "bg-green-500"}`} />
                {v.status === "telat" ? "Telat Servis!" : "Aktif"}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-[11px]">
                <span className="text-muted-foreground">KM Saat Ini</span>
                <span className="font-semibold text-foreground">{v.currentKm.toLocaleString()} km</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-muted-foreground">Servis Berikutnya</span>
                <span className="font-semibold text-foreground">{v.nextServiceKm.toLocaleString()} km</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    v.status === "telat" ? "bg-red-500" : "bg-primary"
                  }`}
                  style={{
                    width: v.status === "telat" ? "100%" : `${(v.currentKm / v.nextServiceKm) * 100}%`,
                  }}
                />
              </div>
            </div>

            {v.status === "telat" && (
              <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-red-50 border border-red-200 text-[10px] font-semibold text-red-700 mb-3">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                Terlewat {(v.currentKm - v.nextServiceKm).toLocaleString()} km — segera servis!
              </div>
            )}

            <Link
              href={`/dashboard/kendaraan/${v.id}`}
              className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Lihat Detail
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ))}

        {/* Add vehicle card */}
        <Link
          href="/dashboard/kendaraan/tambah"
          className="rounded-xl border-2 border-dashed border-border bg-card/50 flex flex-col items-center justify-center p-8 transition-all hover:border-primary/30 hover:bg-primary/[0.02] group"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
            <Plus className="w-6 h-6 text-primary" />
          </div>
          <span className="text-sm font-semibold text-foreground">Tambah Kendaraan Baru</span>
          <span className="text-[11px] text-muted-foreground mt-1">Catat motor atau mobil Anda</span>
        </Link>
      </div>
    </div>
  );
}