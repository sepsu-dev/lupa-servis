"use client";

import { ArrowLeft, Wrench, AlertTriangle, Edit3, Trash2, Car } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function DetailKendaraanPage() {
  const params = useParams();
  // Dummy data — nanti dari API
  const vehicle = {
    id: Number(params.id),
    name: "Honda Vario 150",
    plate: "B 1234 XYZ",
    type: "motor",
    currentKm: 1250,
    nextServiceKm: 2500,
    status: "baik",
    icon: "🏍️",
  };

  const riwayatServis = [
    { date: "15 Jan 2025", type: "Servis Rutin", km: 1000, bengkel: "AHASS Cipete", biaya: 250000 },
    { date: "10 Des 2024", type: "Ganti Ban", km: 800, bengkel: "Bengkel Makmur", biaya: 350000 },
    { date: "25 Nov 2024", type: "Servis Rutin", km: 500, bengkel: "AHSS Cipete", biaya: 200000 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/kendaraan"
          className="p-2 hover:bg-muted rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">{vehicle.name}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{vehicle.plate}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-muted rounded-xl transition-colors">
            <Edit3 className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-red-50 rounded-xl transition-colors">
            <Trash2 className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>

      {/* Status Card */}
      <div className="rounded-xl bg-card border border-border p-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-2xl">
            {vehicle.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-bold text-foreground">{vehicle.name}</span>
              <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold ${
                vehicle.status === "telat"
                  ? "bg-red-50 border-red-200 text-red-700"
                  : "bg-green-50 border-green-200 text-green-700"
              }`}>
                <div className={`w-1.5 h-1.5 rounded-full ${vehicle.status === "telat" ? "bg-red-500" : "bg-green-500"}`} />
                {vehicle.status === "telat" ? "Telat Servis!" : "Aktif"}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">{vehicle.plate}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-5 pt-5 border-t border-border">
          <div>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mb-1">KM Saat Ini</p>
            <p className="text-lg font-bold text-foreground">{vehicle.currentKm.toLocaleString()} km</p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mb-1">Servis Berikutnya</p>
            <p className="text-lg font-bold text-foreground">{vehicle.nextServiceKm.toLocaleString()} km</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-[10px] text-muted-foreground mb-1.5">
            <span>Progress servis</span>
            <span>{Math.min(Math.round((vehicle.currentKm / vehicle.nextServiceKm) * 100), 100)}%</span>
          </div>
          <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${vehicle.status === "telat" ? "bg-red-500" : "bg-primary"}`}
              style={{
                width: vehicle.status === "telat" ? "100%" : `${(vehicle.currentKm / vehicle.nextServiceKm) * 100}%`,
              }}
            />
          </div>
        </div>

        {vehicle.status === "telat" && (
          <div className="flex items-center gap-1.5 p-3 rounded-lg bg-red-50 border border-red-200 text-[11px] font-semibold text-red-700 mt-4">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            Terlewat {(vehicle.currentKm - vehicle.nextServiceKm).toLocaleString()} km — segera servis!
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/dashboard/riwayat"
          className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-sm transition-all"
        >
          <div className="w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center">
            <Wrench className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Catat Servis</p>
            <p className="text-[10px] text-muted-foreground">Tambah riwayat servis baru</p>
          </div>
        </Link>
        <Link
          href="/dashboard/kendaraan/tambah"
          className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-sm transition-all"
        >
          <div className="w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center">
            <Car className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Tambah Kendaraan</p>
            <p className="text-[10px] text-muted-foreground">Daftarkan kendaraan baru Anda</p>
          </div>
        </Link>
      </div>

      {/* Riwayat Servis Kendaraan */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-foreground">Riwayat Servis</h2>
          <Link href="/dashboard/riwayat" className="text-[10px] font-semibold text-primary hover:underline">
            Lihat Semua
          </Link>
        </div>
        <div className="rounded-xl bg-card border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase">Tanggal</th>
                  <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase">Jenis</th>
                  <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase">KM</th>
                  <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase">Bengkel</th>
                  <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase text-right">Biaya</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {riwayatServis.map((r, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 text-xs text-muted-foreground">{r.date}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-primary/5 text-[10px] font-semibold text-primary border border-primary/10">
                        {r.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{r.km.toLocaleString()} km</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{r.bengkel}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-foreground text-right">
                      Rp {r.biaya.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}