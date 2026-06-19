"use client";

import Link from "next/link";
import { ArrowLeft, Scale, FileText, HelpCircle } from "lucide-react";

const sections = [
    {
        title: "1. Penerimaan Ketentuan",
        content: "Dengan mengakses dan menggunakan layanan lupa.servis (\"Layanan\"), Anda menyatakan telah membaca, memahami, dan menyetujui untuk terikat dengan Syarat dan Ketentuan ini. Jika Anda tidak setuju dengan sebagian atau seluruh ketentuan ini, mohon untuk tidak menggunakan Layanan."
    },
    {
        title: "2. Deskripsi Layanan",
        content: "lupa.servis menyediakan platform pencatatan jadwal servis kendaraan secara digital, termasuk pencatatan riwayat servis, pengingat jadwal melalui notifikasi WhatsApp, dashboard pemantauan kendaraan, dan fitur pendukung lainnya yang akan ditambahkan dari waktu ke waktu."
    },
    {
        title: "3. Pendaftaran Akun",
        content: "Anda wajib mendaftar dan membuat akun untuk menggunakan Layanan. Informasi yang Anda berikan harus akurat, lengkap, dan terkini. Anda bertanggung jawab penuh atas keamanan kata sandi dan segala aktivitas yang terjadi dalam akun Anda. Kami berhak menonaktifkan akun jika ditemukan pelanggaran terhadap ketentuan ini."
    },
    {
        title: "4. Privasi & Data",
        content: "Kami menghormati privasi Anda. Informasi pribadi yang dikumpulkan (nama, email, nomor WhatsApp, data kendaraan) akan digunakan sesuai dengan Kebijakan Privasi kami. Kami tidak akan membagikan data pribadi Anda kepada pihak ketiga tanpa persetujuan, kecuali diwajibkan oleh hukum."
    },
    {
        title: "5. Penggunaan Layanan",
        content: "Anda setuju untuk menggunakan Layanan hanya untuk tujuan yang sah dan sesuai dengan ketentuan ini. Dilarang keras menyalahgunakan Layanan untuk tujuan ilegal, mengganggu atau membebani server secara berlebihan, mencoba mengakses sistem tanpa izin, atau menggunakan Layanan untuk mengirimkan konten berbahaya."
    },
    {
        title: "6. Batasan Tanggung Jawab",
        content: "Layanan disediakan \"sebagaimana adanya\" tanpa jaminan apapun. lupa.servis tidak bertanggung jawab atas kerugian akibat penggunaan Layanan, keterlambatan atau kegagalan notifikasi, akurasi data yang dimasukkan pengguna, atau gangguan layanan akibat pemeliharaan atau force majeure."
    },
    {
        title: "7. Kekayaan Intelektual",
        content: "Seluruh konten, desain, logo, dan kode pada Layanan adalah milik lupa.servis dan dilindungi hak cipta. Anda tidak diperkenankan menyalin, memodifikasi, mendistribusikan, atau menggunakan konten Layanan untuk tujuan komersial tanpa izin tertulis."
    },
    {
        title: "8. Perubahan Ketentuan",
        content: "Kami berhak mengubah Syarat dan Ketentuan ini sewaktu-waktu. Perubahan akan diinformasikan melalui Layanan atau kontak yang Anda daftarkan. Penggunaan Layanan setelah perubahan berlaku menandakan persetujuan Anda terhadap ketentuan yang telah diperbarui."
    },
    {
        title: "9. Penghentian Layanan",
        content: "Kami berhak menangguhkan atau menghentikan akses Anda ke Layanan jika melanggar ketentuan ini, tanpa pemberitahuan sebelumnya. Anda dapat berhenti menggunakan Layanan kapan saja dengan menghapus akun melalui pengaturan."
    },
    {
        title: "10. Hukum yang Berlaku",
        content: "Syarat dan Ketentuan ini diatur berdasarkan hukum yang berlaku di Negara Kesatuan Republik Indonesia. Setiap sengketa yang timbul akan diselesaikan melalui musyawarah mufakat, dan jika tidak tercapai, akan diselesaikan di pengadilan yang berwenang."
    }
];

export default function SyaratKetentuanPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Banner */}
            <div className="relative border-b border-border bg-gradient-to-b from-muted/30 to-background overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/[0.03] rounded-full blur-3xl pointer-events-none" />
                <div className="container max-w-4xl mx-auto px-6 pt-24 pb-16 relative z-10">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-[11px] font-bold text-muted-foreground hover:text-foreground transition-colors mb-8 group"
                    >
                        <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
                        Kembali ke Beranda
                    </Link>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-5">
                        <Scale className="w-3 h-3 text-primary" />
                        <span className="text-[10px] font-bold text-primary tracking-wider uppercase">Legal</span>
                    </div>

                    <h1 className="text-[32px] md:text-[44px] font-black text-foreground tracking-tight leading-tight">
                        Syarat &{" "}
                        <span className="text-primary">Ketentuan</span>
                    </h1>
                    <p className="text-sm text-muted-foreground font-medium mt-3 max-w-xl leading-relaxed">
                        Dengan menggunakan layanan lupa.servis, Anda menyetujui syarat dan ketentuan yang tercantum di bawah ini. Harap baca dengan saksama.
                    </p>
                    <p className="text-[10px] font-bold text-muted-foreground mt-4">
                        Berlaku mulai: 1 Januari 2026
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
                        Jika Anda memiliki pertanyaan mengenai Syarat dan Ketentuan ini, jangan ragu untuk menghubungi tim dukungan kami.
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