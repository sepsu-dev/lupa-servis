"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Car,
  Wrench,
  Bell,
  LogOut,
  Menu,
  X,
  Plus,
  ChevronRight,
  Settings,
} from "lucide-react";
import { useState } from "react";

const mainLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/kendaraan", label: "Kendaraan", icon: Car },
  { href: "/dashboard/riwayat", label: "Riwayat Servis", icon: Wrench },
];

const secondaryLinks = [
  { href: "/dashboard/pengaturan", label: "Pengaturan", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile menu overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-5 border-b border-border">
            <div className="flex items-center justify-between">
              <Link href="/dashboard" className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">LS</span>
                </div>
                <div>
                  <span className="text-sm font-bold text-foreground">lupa.servis</span>
                  <p className="text-[9px] text-muted-foreground font-medium">Dashboard</p>
                </div>
              </Link>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-1.5 hover:bg-muted rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            <p className="px-3.5 py-1.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
              Menu
            </p>
            {mainLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href + "/"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary/10 text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  <link.icon className={`w-4.5 h-4.5 ${isActive ? "text-primary" : ""}`} />
                  <span>{link.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-primary" />}
                </Link>
              );
            })}
            <div className="my-3 border-t border-border" />
            <p className="px-3.5 py-1.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
              Lainnya
            </p>
            {secondaryLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary/10 text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  <link.icon className={`w-4.5 h-4.5 ${isActive ? "text-primary" : ""}`} />
                  <span>{link.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-primary" />}
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-3 border-t border-border">
            <div className="rounded-xl bg-muted/30 p-3 mb-3">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-[10px] font-semibold text-foreground">Semua gratis</span>
              </div>
              <p className="text-[9px] text-muted-foreground leading-relaxed">
                Nikmati semua fitur tanpa biaya. Nggak ada batasan kendaraan.
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4.5 h-4.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="flex items-center justify-between px-4 md:px-6 h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 hover:bg-muted rounded-xl"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
                <Link href="/" className="hover:text-foreground transition-colors">Beranda</Link>
                <span>/</span>
                <span className="text-foreground font-medium">Dashboard</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard/kendaraan/tambah"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
              >
                <Plus className="w-3.5 h-3.5" />
                Kendaraan Baru
              </Link>
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-muted/30 border border-border">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <span className="text-[10px] font-medium text-muted-foreground">WA Aktif</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}