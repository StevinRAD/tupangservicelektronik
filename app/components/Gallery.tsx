"use client";

import { useState } from "react";
import ScrollAnimation from "./ScrollAnimation";

const galleryItems = [
  { emoji: "📺", label: "Perbaikan TV LED, LCD, Tabung", color: "#0EA5E9" },
  { emoji: "🧊", label: "Perbaikan Kulkas", color: "#0284C7" },
  { emoji: "👕", label: "Service Mesin Cuci", color: "#0891B2" },
  { emoji: "🔊", label: "Rakit & Service Audio", color: "#0369A1" },
  { emoji: "⚡", label: "Instalasi & Arsitektur Listrik", color: "#0E7490" },
  { emoji: "🌀", label: "Service Kipas & Pompa", color: "#06B6D4" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="galeri" style={{ background: "var(--bg-primary)" }}>
      <div className="section-container">
        <ScrollAnimation>
          <div className="accent-line" />
          <h2 className="section-title">Galeri Pekerjaan</h2>
          <p className="section-subtitle">
            Dokumentasi hasil pekerjaan kami dalam menangani berbagai perbaikan
            elektronik.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {galleryItems.map((item, i) => (
            <ScrollAnimation key={i} delay={Math.min(i + 1, 6) as 1|2|3|4|5|6}>
              <button
                onClick={() => setLightbox(i)}
                className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-xl"
                style={{
                  background: `linear-gradient(135deg, ${item.color}22, ${item.color}44)`,
                  border: "1px solid var(--border-color)",
                }}
              >
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center transition-transform duration-500 group-hover:scale-110"
                >
                  <span className="text-5xl sm:text-6xl mb-3 drop-shadow-lg">
                    {item.emoji}
                  </span>
                  <span
                    className="text-xs sm:text-sm font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: "var(--bg-glass)",
                      color: "var(--text-primary)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(to top, ${item.color}88, transparent)`,
                  }}
                />
              </button>
            </ScrollAnimation>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-3xl p-10 text-center"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full transition-colors"
              style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)" }}
            >
              ✕
            </button>
            <span className="text-7xl sm:text-8xl block mb-4">
              {galleryItems[lightbox].emoji}
            </span>
            <h3
              className="text-xl font-bold mb-2"
              style={{ color: "var(--text-primary)" }}
            >
              {galleryItems[lightbox].label}
            </h3>
            <p style={{ color: "var(--text-muted)" }} className="text-sm">
              Salah satu layanan unggulan kami di Tupang Service Elektronik
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
