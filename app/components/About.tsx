"use client";

import { useEffect, useRef, useState } from "react";
import ScrollAnimation from "./ScrollAnimation";

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl font-black" style={{ color: "var(--accent-primary)" }}>
      {count.toLocaleString("id-ID")}
      {suffix}
    </div>
  );
}

const stats = [
  { value: 15, suffix: "+", label: "Tahun Pengalaman" },
  { value: 2500, suffix: "+", label: "Pelanggan Puas" },
  { value: 5000, suffix: "+", label: "Unit Diperbaiki" },
];

export default function About() {
  return (
    <section
      id="tentang"
      style={{ background: "var(--section-alt-bg)" }}
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <ScrollAnimation animation="slide-left">
            <div className="accent-line" style={{ margin: "0 0 1rem 0" }} />
            <h2
              className="text-3xl sm:text-4xl font-black mb-6 tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              Tentang <span className="accent-text">Tupang Service</span>
            </h2>
            <p
              className="text-base leading-relaxed mb-4"
              style={{ color: "var(--text-secondary)" }}
            >
              <strong>Tupang Service Elektronik</strong> adalah bengkel yang telah melayani
              masyarakat selama <strong>lebih dari 15 tahun</strong>. Berawal dari hobi
              dan kecintaan yang mendalam pada dunia elektronika, kami telah membangun
              karir panjang yang didasari oleh integritas dan kepercayaan ribuan pelanggan.
            </p>
            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: "var(--text-secondary)" }}
            >
              Didukung oleh keahlian spesialis dan peralatan modern, kami mampu menangani
              berbagai tingkat kesulitan kerusakan—mulai dari televisi klasik (tabung)
              hingga perakitan sistem audio kustom yang presisi seperti amplifier,
              speaker, dan mixer profesional.
            </p>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--text-secondary)" }}
            >
              Kami tidak hanya memperbaiki, tapi juga berinovasi. Dengan pengalaman ribuan
              jam kerja, kami menjamin setiap perangkat yang Anda percayakan akan ditangani
              dengan ketelitian tinggi demi mengembalikan performa optimalnya.
            </p>
            <a
              href="https://wa.me/6282162703047?text=Halo%20Tupang%20Service%2C%20saya%20ingin%20bertanya%20tentang%20service%20elektronik"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Konsultasi Gratis
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </ScrollAnimation>

          {/* Right - Stats + Visual */}
          <ScrollAnimation animation="slide-right">
            <div
              className="rounded-3xl p-8 sm:p-10"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              {/* Workshop Image Placeholder with gradient */}
              <div
                className="w-full h-48 sm:h-56 rounded-2xl mb-8 flex items-center justify-center overflow-hidden"
                style={{
                  background: "var(--accent-gradient)",
                  position: "relative",
                }}
              >
                <div
                  className="absolute inset-0 flex items-center justify-center text-white/90"
                  style={{
                    background: "linear-gradient(135deg, rgba(14,165,233,0.9), rgba(6,182,212,0.9))",
                  }}
                >
                  <div className="text-center">
                    <div className="text-5xl mb-3">⚡🔧</div>
                    <div className="text-lg font-bold">Tupang Service Elektronik</div>
                    <div className="text-sm opacity-80">Service Profesional & Terpercaya</div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map((s, i) => (
                  <div key={i} className="text-center">
                    <Counter target={s.value} suffix={s.suffix} />
                    <div
                      className="text-xs sm:text-sm mt-1 font-medium"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
