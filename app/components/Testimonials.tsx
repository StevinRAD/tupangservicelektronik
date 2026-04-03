"use client";

import { useEffect, useRef, useState } from "react";
import ScrollAnimation from "./ScrollAnimation";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Pelanggan Tetap",
    text: "Service AC saya cepat dan hasilnya memuaskan. AC kembali dingin seperti baru. Teknisinya juga ramah dan menjelaskan masalahnya dengan baik.",
    rating: 5,
  },
  {
    name: "Siti Rahmawati",
    role: "Ibu Rumah Tangga",
    text: "Mesin cuci yang sudah lama rusak akhirnya bisa diperbaiki di sini. Harganya juga sangat terjangkau. Recommended banget!",
    rating: 5,
  },
  {
    name: "Ahmad Fadli",
    role: "Wiraswasta",
    text: "TV LED saya mati total, dibawa ke sini langsung ditangani. Dalam sehari sudah beres. Mantap pelayanannya!",
    rating: 5,
  },
  {
    name: "Dewi Lestari",
    role: "Karyawan Swasta",
    text: "Kulkas 2 pintu saya tidak dingin, teknisi datang ke rumah dan langsung ditangani. Sangat profesional dan ada garansi servicenya.",
    rating: 4,
  },
  {
    name: "Rizki Pratama",
    role: "Mahasiswa",
    text: "Dispenser saya diperbaiki dengan cepat dan biayanya sangat murah. Recommended buat yang cari tempat service terpercaya.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < count ? "#FBBF24" : "var(--border-color)"}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    timer.current = setInterval(() => {
      setCurrent((p) => (p + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer.current);
  }, []);

  const goTo = (i: number) => {
    setCurrent(i);
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setCurrent((p) => (p + 1) % testimonials.length);
    }, 5000);
  };

  return (
    <section
      id="testimoni"
      style={{ background: "var(--section-alt-bg)" }}
    >
      <div className="section-container">
        <ScrollAnimation>
          <div className="accent-line" />
          <h2 className="section-title">Apa Kata Pelanggan</h2>
          <p className="section-subtitle">
            Kepuasan pelanggan adalah kebanggaan kami. Berikut testimoni dari
            pelanggan setia Tupang Service Elektronik.
          </p>
        </ScrollAnimation>

        <ScrollAnimation>
          <div className="max-w-2xl mx-auto">
            {/* Testimonial Card */}
            <div
              className="relative rounded-3xl p-8 sm:p-10 transition-all duration-500"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                boxShadow: "var(--shadow-md)",
                minHeight: "280px",
              }}
            >
              {/* Quote icon */}
              <div
                className="absolute top-6 right-8 text-5xl font-serif leading-none opacity-10"
                style={{ color: "var(--accent-primary)" }}
              >
                &ldquo;
              </div>

              <div
                key={current}
                style={{ animation: "fadeInUp 0.5s ease-out" }}
              >
                <Stars count={testimonials[current].rating} />
                <p
                  className="text-base sm:text-lg leading-relaxed mb-6 italic"
                  style={{ color: "var(--text-secondary)" }}
                >
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ background: "var(--accent-gradient)" }}
                  >
                    {testimonials[current].name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <div
                      className="font-bold text-sm"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {testimonials[current].name}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {testimonials[current].role}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                  style={{
                    background:
                      i === current
                        ? "var(--accent-primary)"
                        : "var(--border-color)",
                    transform: i === current ? "scale(1.3)" : "scale(1)",
                  }}
                  aria-label={`Testimoni ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
