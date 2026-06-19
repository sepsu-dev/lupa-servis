"use client";

import Link from "next/link";
import { ArrowLeft, Shield, FileText, HelpCircle } from "lucide-react";

const sections = [
    {
        title: "1. Pendahuluan",
        content: "lupa.servis (\"kami\") berkomitmen untuk melindungi privasi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi yang Anda berikan saat menggunakan layanan pencatatan servis kendaraan. Dengan menggunakan Layanan, Anda menyetujui pengumpulan dan penggunaan informasi sesuai dengan kebijakan ini."
    },
    {
        title: "2. Informasi yang Kami Kumpulkan",
        content: "Kami mengumpulkan informasi akun (nama, email, nomor WhatsApp, kata sandi terenkripsi), informasi kendaraan (nama, tipe, plat nomor, riwayat KM, catatan servis, jadwal, biaya), dan informasi penggunaan secara agregat & anonim (waktu akses, alamat IP untuk keamanan, info browser)."
    },
    {
        title: "3. Informasi yang TIDAK Kami Bagikan",
        content: "Kami tidak pernah membagikan data kendaraan atau nomor WhatsApp Anda ke pihak ketiga. Nomor WhatsApp Anda hanya digunakan untuk mengirim pengingat servis otomatis. Data kendaraan Anda bersifat pribadi dan hanya bisa diakses oleh Anda setelah login."
    },
    {
        title: "4. Bagaimana Kami Menggunakan Informasi Anda",
        content: "Informasi yang kami kumpulkan digunakan untuk: menyediakan layanan pencatatan servis kendaraan, mengirim notifikasi WhatsApp pengingat jadwal servis, menyimpan dan menampilkan riwayat servis kendaraan Anda, membantu Anda mengatur jadwal servis berdasarkan kilometer, dan menganalisis tren penggunaan untuk meningkatkan kualitas Layanan."
    },
    {
        title: "5. Keamanan Data",
        content: "Kami menerapkan langkah-langkah keamanan teknis dan organisasional yang ketat: enkripsi data di semua tingkat, autentikasi login yang aman, proteksi akses data berdasarkan akun pengguna, sistem deteksi aktivitas mencurigakan, dan audit keamanan berkala."
    },
    {
        title: "6. Penyimpanan & Retensi Data",
        content: "Data akun dan kendaraan Anda disimpan selama akun Anda aktif. Jika akun dihapus, semua data akan dihapus dalam waktu 30 hari. Log akses dan penggunaan disimpan secara anonim untuk tujuan keamanan selama maksimal 90 hari."
    },
    {
        title: "7. Pembagian Data dengan Pihak Ketiga",
        content: "Kami tidak menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga, kecuali: jika diwajibkan oleh hukum, untuk melindungi hak/properti/keselamatan, atau dengan penyedia layanan tepercaya (misalnya hosting) yang terikat kewajiban kerahasiaan."
    },
    {
        title: "8. Hak Anda",
        content: "Anda memiliki hak untuk: mengakses data pribadi yang kami simpan, meminta koreksi data yang tidak akurat, meminta penghapusan data akun, menarik persetujuan penggunaan data kapan saja, dan mengekspor data akun Anda. Hubungi support@lupa.servis untuk menggunakan hak-hak di atas."
    },
    {
        title: "9. Cookie",
        content: "Kami menggunakan cookie dan teknologi serupa untuk menjaga sesi login Anda, memahami preferensi pengguna, dan menganalisis tren lalu lintas. Anda dapat mengontrol penggunaan cookie melalui pengaturan browser Anda."
    },
    {
        title: "10. Perubahan Kebijakan Privasi",
        content: "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan signifikan akan diumumkan melalui email atau pemberitahuan di dalam Layanan. Kami mendorong Anda untuk meninjau halaman ini secara berkala."
    },
    {
        title: "11. Kontak",
        content: "Jika Anda memiliki pertanyaan, kekhawatiran, atau permintaan terkait Kebijakan Privasi ini, silakan hubungi: support@lupa.servis"
    }
];

export default function KebijakanPrivasiPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Banner */}
            <div className="relative border-b border-border bg-gradient-to-b from-muted/30 to-background overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-primary/[0.03] rounded-full blur-3xl pointer-events-none" />
                <div className="container max-w-4xl mx-auto px-6 pt-24 pb-16 relative z-10">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-[11px] font-bold text-muted-foreground hover:text-foreground transition-colors mb-8 group"
                    >
                        <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
                        Kembali ke Beranda
                    </Link>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-5">
                        <Shield className="w-3 h-3 text-primary" />
                        <span className="text-[10px] font-bold text-primary tracking-wider uppercase">Privasi</span>
                    </div>

                    <h1 className="text-[32px] md:text-[44px] font-black text-foreground tracking-tight leading-tight">
                        Kebijakan{" "}
                        <span className="text-primary">Privasi</span>
                    </h1>
                    <p className="text-sm text-muted-foreground font-medium mt-3 max-w-xl leading-relaxed">
                        Bagaimana kami mengelola dan melindungi data kendaraan serta nomor WhatsApp Anda. Privasi Anda adalah prioritas kami.
                    </p>
                    <p className="text-[10px] font-bold text-muted-foreground mt-4">
                        Terakhir diperbarui: 18 Juni 2026
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="container max-w-4xl mx-auto px-6 py-16">
                <div className="space-y-10">
                    {sections.map((section, index) => (
                        <div
                            key={index}
                            className="group bg-card border border-border rounded-xl p-6 md:p-8 hover:shadow-md hover:border-primary/10 transition-all duration-300"
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                                    <FileText size={16} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h2 className="text-base font-black text-foreground mb-3">{section.title}</h2>
                                    <p className="text-[13px] text-muted-foreground leading-relaxed">
                                        {section.content}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary Card */}
                <div className="mt-14 bg-gradient-to-br from-primary/5 via-primary/[0.02] to-transparent border border-primary/10 rounded-xl p-6 md:p-8 text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                        <HelpCircle className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-base font-black text-foreground mb-2">Ada Pertanyaan?</h3>
                    <p className="text-[13px] text-muted-foreground max-w-md mx-auto leading-relaxed">
                        Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, jangan ragu untuk menghubungi tim dukungan kami.
                    </p>
                    <div className="flex items-center justify-center gap-4 mt-5">
                        <Link
                            href="/pusat-bantuan"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/25 transition-all text-[11px] font-black active:scale-95"
                        >
                            Pusat Bantuan
                        </Link>
                        <a
                            href="mailto:support@lupa.servis"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-card border border-border text-foreground rounded-lg hover:bg-muted transition-all text-[11px] font-black active:scale-95"
                        >
                            Hubungi Kami
                        </a>
                    </div>
                </div>

                {/* Back link */}
                <div className="mt-10 text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-[11px] font-bold text-muted-foreground hover:text-foreground transition-colors group"
                    >
                        <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        </div>
    );
}