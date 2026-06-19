"use client";

import { Search } from "lucide-react";

const riwayat = [
  { vehicle: "Honda Vario 150", date: "15 Jan 2025", type: "Servis Rutin", km: 1000, bengkel: "AHASS Cipete", biaya: 250000 },
  { vehicle: "Toyota Avanza", date: "20 Des 2024", type: "Ganti Oli", km: 8000, bengkel: "Toyota Fatmawati", biaya: 650000 },
  { vehicle: "Honda Vario 150", date: "10 Des 2024", type: "Ganti Ban", km: 800, bengkel: "Bengkel Makmur", biaya: 350000 },
  { vehicle: "Honda Vario 150", date: "25 Nov 2024", type: "Servis Rutin", km: 500, bengkel: "AHSS Cipete", biaya: 200000 },
  { vehicle: "Toyota Avanza", date: "15 Okt 2024", type: "Rotasi Ban", km: 7500, bengkel: "Toyota Fatmawati", biaya: 150000 },
];

export default function RiwayatPage() {
  const totalBiaya = riwayat.reduce((sum, r) => sum + r.biaya, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">Riwayat Servis</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Semua catatan servis kendaraan Anda ({riwayat.length} servis, total Rp {totalBiaya.toLocaleString()})
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Cari riwayat servis..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
      </div>

      {/* Tabel Riwayat */}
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
  );
}