"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Copy, Terminal } from "lucide-react";

const codeSamples = {
  cURL: `curl -X POST https://api.kirimwa.my.id/v1/otp/send \\
  -H "Authorization: Bearer WA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "phone": "6281234567890",
    "code": "782391",
    "expiry": 300
  }'`,
  "Node.js": `import { KirimWA } from 'kirim-otp-wa';

const client = new KirimWA(process.env.WA_API_KEY);

const response = await client.otp.send({
  phone: "6281234567890",
  code: "782391",
  expiry: 300 // 5 menit
});

console.log(response.status); // "sent"`,
  Python: `from kirimwa import KirimWA

client = KirimWA(api_key="WA_API_KEY")

response = client.otp.send(
    phone="6281234567890",
    code="782391",
    expiry=300  # 5 menit
)

print(response.status)  # "sent"`,
};

export function VisualShowcase() {
  const [activeTab, setActiveTab] = useState("cURL");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const code = codeSamples[activeTab as keyof typeof codeSamples];
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="developer" className="py-24 bg-background">
      <div className="container max-w-5xl mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text */}
          <div className="flex-1 text-left">
            <span className="inline-block px-4 py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] font-bold mb-6 uppercase tracking-[0.25em]">
              Developer Preview
            </span>

            <h2 className="text-[32px] md:text-[44px] font-black tracking-[-0.03em] text-foreground font-heading leading-[1.1] mb-6">
              Integrasi{" "}
              <span className="text-primary">Kurang dari 10 Baris.</span>
            </h2>
            <p className="text-[15px] text-muted-foreground font-medium leading-[1.7] mb-8 max-w-sm">
              Cukup panggil satu endpoint API. Kami handle sisanya — dari rendering pesan WhatsApp hingga tracking status pengiriman.
            </p>

            <ul className="space-y-5">
              {[
                { label: "POST /api/v1/otp/send", desc: "Endpoint utama untuk mengirim OTP." },
                { label: "Response < 200ms", desc: "API response time rata-rata di bawah 200ms." },
                { label: "Callback Webhook", desc: "Dapatkan notifikasi status pengiriman real-time." },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    0{i + 1}
                  </div>

                  <div>
                    <p className="text-[14px] font-bold text-foreground">{item.label}</p>
                    <p className="text-[13px] text-muted-foreground font-medium">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href="/register"
              className="inline-flex items-center gap-2 mt-10 text-[13px] font-bold text-primary hover:underline underline-offset-4"
            >
              Mulai Integrasi →
            </Link>
          </div>

          {/* Code Block */}
          <div className="flex-1 w-full relative">
            <div className="rounded-xl border border-border bg-[#0A0A0A] shadow-lg relative z-10 overflow-hidden">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-white/[0.08] bg-[#161616]">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <div className="ml-auto flex items-center gap-1 text-white/30">
                  <Terminal className="w-3 h-3" />
                  <span className="text-[9px] font-bold tracking-widest uppercase">
                    kirim.otp.wa
                  </span>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-white/[0.06] bg-[#1a1a1a]">
                {Object.keys(codeSamples).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                      activeTab === tab
                        ? "text-white bg-white/[0.06] border-b-2 border-primary"
                        : "text-white/40 hover:text-white/70"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
                <div className="ml-auto flex items-center pr-2">
                  <button
                    onClick={handleCopy}
                    className="p-1.5 rounded text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all"
                    title="Copy code"
                  >
                    {copied ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Code content */}
              <div className="p-5 overflow-x-auto">
                <pre className="text-[12px] leading-[1.8] font-mono text-left text-white/80 whitespace-pre">
                  <code>{codeSamples[activeTab as keyof typeof codeSamples]}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}