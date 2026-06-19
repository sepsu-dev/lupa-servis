import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit, Bricolage_Grotesque } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";
import "@/app/globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export function generateMetadata(): Metadata {
  return {
    title: {
      default: "lupa.servis — Catat & Ingatkan Jadwal Servis Kendaraan",
      template: `%s — lupa.servis`,
    },
    description:
      "Aplikasi pencatatan servis kendaraan gratis. Catat riwayat servis motor & mobil, dapatkan notifikasi WhatsApp ketika jadwal servis sudah dekat. Jangan sampai lupa servis lagi!",
    keywords: [
      "servis kendaraan",
      "catat servis motor",
      "catat servis mobil",
      "pengingat servis",
      "notifikasi servis WhatsApp",
      "jadwal servis",
      "riwayat servis",
      "aplikasi servis gratis",
      "lupa servis",
      "Indonesia",
    ],
    openGraph: {
      title: "lupa.servis — Catat & Ingatkan Jadwal Servis Kendaraan",
      description:
        "Catat riwayat servis kendaraan Anda dan dapatkan notifikasi WhatsApp ketika jadwal servis sudah dekat. Gratis selamanya!",
      type: "website",
      locale: "id_ID",
    },
  };
}

import { TooltipProvider } from "@/components/ui/tooltip";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${outfit.variable} ${bricolage.variable}`}
    >
      <body className="antialiased font-sans min-h-screen bg-background text-foreground">
        <NextTopLoader showSpinner={false} color="#F97316" />
        <TooltipProvider>
          {children}
        </TooltipProvider>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}