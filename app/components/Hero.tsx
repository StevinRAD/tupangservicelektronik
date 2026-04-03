"use client";

import { useEffect, useState } from "react";

const floatingIcons = [
  { emoji: "📺", top: "15%", left: "8%", delay: "0s", duration: "6s" },
  { emoji: "❄️", top: "25%", right: "10%", delay: "1s", duration: "7s" },
  { emoji: "🔧", top: "60%", left: "5%", delay: "2s", duration: "5s" },
  { emoji: "💻", top: "70%", right: "8%", delay: "0.5s", duration: "8s" },
  { emoji: "🔌", top: "40%", left: "12%", delay: "1.5s", duration: "6.5s" },
  { emoji: "📱", top: "50%", right: "15%", delay: "3s", duration: "7s" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center justify-center overflow-hidden circuit-bg"
      style={{ background: "var(--hero-bg)" }}
    >
      {/* Floating Icons */}
      {mounted &&
        floatingIcons.map((icon, i) => (
          <div
            key={i}
            className="absolute text-3xl sm:text-4xl opacity-20 pointer-events-none select-none hidden sm:block"
            style={{
              top: icon.top,
              left: icon.left,
              right: icon.right,
              animation: `floatSlow ${icon.duration} ease-in-out ${icon.delay} infinite`,
            }}
          >
            {icon.emoji}
          </div>
        ))}

      {/* Gradient Orbs */}
      <div
        className="absolute top-1/4 -left-32 w-64 h-64 rounded-full blur-[100px] opacity-30 pointer-events-none"
        style={{ background: "var(--accent-primary)" }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: "var(--accent-secondary)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
          style={{
            background: "var(--bg-card)",
            color: "var(--accent-primary)",
            border: "1px solid var(--border-accent)",
            boxShadow: "var(--shadow-sm)",
            animation: mounted ? "fadeInUp 0.6s ease-out forwards" : "none",
          }}
        >
          ⚡ Service Elektronik Profesional
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-6"
          style={{
            color: "var(--text-primary)",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease-out 0.2s",
          }}
        >
          Solusi{" "}
          <span className="hero-gradient-text">Terpercaya</span>
          <br />
          Elektronik Anda
        </h1>

        <p
          className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{
            color: "var(--text-muted)",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease-out 0.4s",
          }}
        >
          Kami menyediakan jasa perbaikan dan perawatan berbagai peralatan elektronik
          rumah tangga dengan teknisi berpengalaman, pengerjaan cepat, dan garansi
          service.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease-out 0.6s",
          }}
        >
          <a
            href="https://wa.me/6282162703047?text=Halo%20Tupang%20Service%2C%20saya%20ingin%20konsultasi%20service%20elektronik"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Hubungi via WhatsApp
          </a>
          <a href="#layanan" className="btn-secondary text-base">
            Lihat Layanan Kami
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          style={{
            opacity: mounted ? 0.5 : 0,
            transition: "opacity 1s ease-out 1.2s",
            animation: "float 3s ease-in-out infinite",
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="2"
          >
            <polyline points="7 13 12 18 17 13" />
            <polyline points="7 6 12 11 17 6" />
          </svg>
        </div>
      </div>
    </section>
  );
}
