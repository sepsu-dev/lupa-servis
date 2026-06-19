"use client";

import { useState, useEffect } from "react";
import {
  Car,
  Bell,
  Wrench,
  AlertTriangle,
  Clock,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  Plus,
  CalendarCheck,
  Activity,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  // Dummy data — nanti diganti dengan data dari API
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

  const riwayat = [
    { vehicle: "Honda Vario 150", date: "15 Jan 2025", type: "Servis Rutin", km: 1000, bengkel: "AHASS Cipete", biaya: 250000 },
    { vehicle: "Toyota Avanza", date: "20 Des 2024", type: "Ganti Oli", km: 8000, bengkel: "Toyota Fatmawati", biaya: 650000 },
    { vehicle: "Honda Vario 150", date: "10 Des 2024", type: "Ganti Ban", km: 800, bengkel: "Bengkel Makmur", biaya: 350000 },
  ];

  const getServiceStats = () => {
    const totalBiaya = riwayat.reduce((sum, r) => sum + r.biaya, 0);
    return { totalBiaya, totalServis: riwayat.length };
  };

  const stats = getServiceStats();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Section */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Pantau jadwal servis semua kendaraan Anda dalam satu tempat.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Car, label: "Kendaraan", value: `${vehicles.length}`, color: "bg-blue-500/10 text-blue-600", desc: "motor & mobil" },
          { icon: AlertTriangle, label: "Peringatan", value: vehicles.filter(v => v.status === "telat").length.toString(), color: "bg-red-500/10 text-red-600", desc: "butuh servis segera" },
          { icon: Bell, label: "Pengingat Aktif", value: `${vehicles.length}`, color: "bg-emerald-500/10 text-emerald-600", desc: "via WA otomatis" },
          { icon: Wrench, label: "Total Servis", value: `${stats.totalServis}x`, color: "bg-purple-500/10 text-purple-600", desc: `Rp ${(stats.totalBiaya / 1000).toFixed(0)}rb` },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-card border border-border p-4 transition-all hover:shadow-sm hover:border-primary/20">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-9 h-9 rounded-lg ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-4.5 h-4.5" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">{stat.desc}</div>
          </div>
        ))}
      </div>

      {/* Kendaraan Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Kendaraan Saya</h2>
          <Link
            href="/dashboard/kendaraan/tambah"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Kendaraan
          </Link>
        </div>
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

      {/* Riwayat Terbaru */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Riwayat Servis Terbaru</h2>
          <Link
            href="/dashboard/riwayat"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            Lihat Semua
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="rounded-xl bg-card border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="px-4 py-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Kendaraan</th>
                  <th className="px-4 py-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Tanggal</th>
                  <th className="px-4 py-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Jenis</th>
                  <th className="px-4 py-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">KM</th>
                  <th className="px-4 py-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Bengkel</th>
                  <th className="px-4 py-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider text-right">Biaya</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {riwayat.map((r, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3.5 text-xs font-semibold text-foreground">{r.vehicle}</td>
                    <td className="px-4 py-3.5 text-xs text-muted-foreground">{r.date}</td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-primary/5 text-[10px] font-semibold text-primary border border-primary/10">
                        {r.type}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted-foreground">{r.km.toLocaleString()} km</td>
                    <td className="px-4 py-3.5 text-xs text-muted-foreground">{r.bengkel}</td>
                    <td className="px-4 py-3.5 text-xs font-semibold text-foreground text-right">
                      Rp {r.biaya.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="rounded-xl bg-gradient-to-br from-primary/5 via-primary/[0.02] to-transparent border border-primary/10 p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground mb-1">Tips: Hindari lupa servis!</h3>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-lg">
              Catat servis setelah bengkel — langsung dari mana aja via HP. Dengan rutin mencatat, sistem kami bisa 
              mengingatkan jadwal servis selanjutnya otomatis lewat WhatsApp. Dijamin gak bakal lupa lagi!
            </p>
            <div className="flex items-center gap-4 mt-3 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <Activity className="w-3 h-3 text-primary" /> Catat rutin
              </span>
              <span className="flex items-center gap-1">
                <Bell className="w-3 h-3 text-primary" /> Dapat notif WA
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-primary" /> Servis tepat waktu
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}