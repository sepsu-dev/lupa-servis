"use client";

import Link from "next/link";
import { ArrowLeft, HelpCircle, Mail, MessageCircle } from "lucide-react";

const helpTopics = [
    {
        icon: "🚀",
        title: "Memulai dengan lupa.servis",
        items: [
            { q: "Apa itu lupa.servis?", a: "Lupa.servis adalah aplikasi web gratis untuk mencatat riwayat servis kendaraan Anda. Catat servis motor & mobil, atur jadwal servis berikutnya, dan dapatkan notifikasi WhatsApp otomatis ketika sudah waktunya servis." },
            { q: "Bagaimana cara mendaftar?", a: "Kunjungi halaman Daftar, isi nama lengkap, email, dan kata sandi. Setelah mendaftar, Anda langsung bisa login dan mulai menambahkan kendaraan. Gratis selamanya, tanpa kartu kredit." },
            { q: "Apakah benar-benar gratis?", a: "Ya! Lupa.servis sepenuhnya gratis untuk digunakan. Tidak ada biaya berlangganan, tidak ada batasan jumlah kendaraan, dan tidak ada fitur premium. Semua fitur termasuk notifikasi WhatsApp bisa digunakan gratis selamanya." },
        ],
    },
    {
        icon: "🏍️",
        title: "Kelola Kendaraan",
        items: [
            { q: "Bagaimana cara menambah kendaraan?", a: "Setelah login, klik tombol 'Tambah Kendaraan' di dashboard. Isi nama kendaraan, nomor plat, tipe (motor/mobil), kilometer saat ini, dan interval servis." },
            { q: "Bisa untuk lebih dari satu kendaraan?", a: "Tentu! Anda bisa menambahkan banyak kendaraan sekaligus, baik motor maupun mobil. Setiap kendaraan punya catatan servis, jadwal, dan notifikasi sendiri." },
            { q: "Bagaimana cara mengedit data kendaraan?", a: "Buka halaman Kendaraan di dashboard, klik kendaraan yang ingin diedit, lalu pilih 'Edit'. Anda bisa mengubah nama, plat nomor, kilometer, dan pengaturan lainnya." },
            { q: "Apa yang terjadi jika saya hapus kendaraan?", a: "Semua data kendaraan termasuk riwayat servis akan dihapus permanen. Pastikan sudah membackup data penting sebelum menghapus." },
        ],
    },
    {
        icon: "🔔",
        title: "Notifikasi WhatsApp",
        items: [
            { q: "Bagaimana cara mengaktifkan notifikasi WA?", a: "Setelah mendaftar, masukkan nomor WhatsApp Anda di halaman Pengaturan. Sistem akan mengirim pesan otomatis ketika kendaraan sudah mendekati jadwal servis." },
            { q: "Kapan notifikasi dikirim?", a: "Notifikasi dikirim sesuai interval yang Anda atur, misalnya H-7, H-3, atau H-1 sebelum jadwal servis. Anda juga bisa memilih pengingat berdasarkan kilometer." },
            { q: "Apakah ada biaya untuk notifikasi WA?", a: "Tidak ada biaya sama sekali. Notifikasi WhatsApp adalah fitur gratis yang bisa Anda gunakan tanpa batas." },
            { q: "Kenapa notifikasi tidak masuk?", a: "Beberapa kemungkinan: nomor WhatsApp belum terdaftar/terverifikasi, nomor tidak aktif di WhatsApp, interval notifikasi belum diatur, atau jadwal servis masih jauh." },
        ],
    },
    {
        icon: "📋",
        title: "Riwayat & Catatan Servis",
        items: [
            { q: "Bagaimana cara mencatat servis?", a: "Pilih kendaraan yang ingin dicatat, klik 'Catat Servis Baru'. Isi detail: tanggal, jenis servis, bengkel, biaya, dan kilometer saat servis. Semua tersimpan rapi." },
            { q: "Apa saja yang bisa dicatat?", a: "Anda bisa mencatat berbagai jenis servis: servis rutin, ganti oli, ganti ban, ganti kampas rem, tune-up, servis AC, ganti busi, dan lainnya." },
            { q: "Bisa lihat riwayat servis lama?", a: "Tentu! Semua riwayat servis tersimpan dan bisa diakses kapan saja per kendaraan, lengkap dengan tanggal, jenis servis, biaya, dan bengkel." },
        ],
    },
    {
        icon: "💡",
        title: "Tips & Troubleshooting",
        items: [
            { q: "Berapa idealnya interval servis motor?", a: "Untuk motor matic, servis rutin setiap 2.000-3.000 km atau 3 bulan. Untuk motor manual, setiap 3.000-4.000 km atau 4 bulan. Cek juga buku manual kendaraan Anda." },
            { q: "Berapa idealnya interval servis mobil?", a: "Servis rutin mobil umumnya setiap 5.000-10.000 km atau 6 bulan, tergantung jenis oli. Oli sintetik bisa bertahan hingga 10.000 km, oli mineral perlu diganti setiap 5.000 km." },
            { q: "Apa saja yang dicek saat servis rutin?", a: "Servis rutin meliputi: ganti oli mesin, cek filter udara, busi, kampas rem, tekanan ban, air radiator, dan lampu-lampu. Untuk mobil tambahan cek oli transmisi." },
            { q: "Data saya aman tidak?", a: "Sangat aman. Data kendaraan dan nomor WhatsApp Anda tersimpan dengan enkripsi. Hanya Anda yang bisa mengakses setelah login." },
        ],
    },
];

export default function PusatBantuanPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Banner */}
            <div className="relative border-b border-border bg-gradient-to-b from-muted/30 to-background overflow-hidden">
                <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/[0.03] rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/[0.02] rounded-full blur-3xl pointer-events-none" />
                <div className="container max-w-4xl mx-auto px-6 pt-24 pb-16 relative z-10">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-[11px] font-bold text-muted-foreground hover:text-foreground transition-colors mb-8 group"
                    >
                        <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
                        Kembali ke Beranda
                    </Link>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-5">
                        <HelpCircle className="w-3 h-3 text-primary" />
                        <span className="text-[10px] font-bold text-primary tracking-wider uppercase">Bantuan</span>
                    </div>

                    <h1 className="text-[32px] md:text-[44px] font-black text-foreground tracking-tight leading-tight">
                        Ada yang bisa{" "}
                        <span className="text-primary">kami bantu</span>?
                    </h1>
                    <p className="text-sm text-muted-foreground font-medium mt-3 max-w-xl leading-relaxed">
                        Temukan jawaban seputar pencatatan servis kendaraan, notifikasi WhatsApp, dan tips perawatan motor & mobil.
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="container max-w-4xl mx-auto px-6 py-16">
                {/* Contact card */}
                <div className="mb-16 bg-card border border-border rounded-xl p-6 md:p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/[0.04] rounded-full blur-2xl" />
                    <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-5">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                            <MessageCircle className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[15px] font-bold text-foreground">Tidak menemukan jawaban?</p>
                            <p className="text-sm text-muted-foreground mt-1">Tim dukungan kami siap membantu. Kirim email dan kami akan merespon dalam 1x24 jam.</p>
                        </div>
                        <a
                            href="mailto:support@lupa.servis"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-[13px] font-bold hover:opacity-90 transition-all active:scale-[0.98] shadow-lg shadow-primary/25 shrink-0 w-full sm:w-auto justify-center"
                        >
                            <Mail size={16} />
                            Email Support
                        </a>
                    </div>
                </div>

                {/* Help Topics */}
                <div className="space-y-16">
                    {helpTopics.map((topic) => (
                        <div key={topic.title}>
                            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border">
                                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-xl">
                                    {topic.icon}
                                </div>
                                <h2 className="text-xl font-bold text-foreground">
                                    {topic.title}
                                </h2>
                            </div>
                            <div className="space-y-3">
                                {topic.items.map((item, i) => (
                                    <details
                                        key={i}
                                        className="group rounded-xl bg-card border border-border overflow-hidden [&[open]>summary>svg]:rotate-180 transition-all hover:border-primary/20"
                                    >
                                        <summary className="flex items-start gap-4 p-5 cursor-pointer hover:bg-muted/30 transition-colors list-none">
                                            <div className="w-6 h-6 rounded-lg bg-primary/5 flex items-center justify-center shrink-0 mt-0.5">
                                                <HelpCircle className="w-3.5 h-3.5 text-primary" />
                                            </div>
                                            <span className="flex-1 text-sm font-semibold text-foreground leading-snug pt-0.5">
                                                {item.q}
                                            </span>
                                            <svg
                                                className="w-4 h-4 text-muted-foreground shrink-0 mt-1 transition-transform duration-200"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <polyline points="6 9 12 15 18 9" />
                                            </svg>
                                        </summary>
                                        <div className="px-5 pb-5 pl-[60px]">
                                            <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                                        </div>
                                    </details>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-20 text-center p-8 rounded-xl bg-card border border-border">
                    <p className="text-sm font-bold text-foreground mb-2">Masih punya pertanyaan?</p>
                    <p className="text-sm text-muted-foreground mb-4">Jangan ragu untuk menghubungi tim support kami.</p>
                    <a
                        href="mailto:support@lupa.servis"
                        className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline underline-offset-4"
                    >
                        support@lupa.servis
                        <ArrowLeft size={14} className="rotate-180" />
                    </a>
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