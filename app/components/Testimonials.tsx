"use client";

import { useEffect, useRef, useState } from "react";
import ScrollAnimation from "./ScrollAnimation";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Pelanggan",
    text: "TV Tabung lama saya yang mati total akhirnya bisa hidup lagi setelah dibawa ke sini. Sangat puas dengan hasinya, teknisi handal dan tepat waktu.",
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
    text: "Kulkas 2 pintu saya tidak dingin, langsung ditangani oleh teknisinya. Sangat profesional dan bertanggung jawab jika ada kendala di kemudian hari.",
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
  // Duplicate testimonials for seamless marquee effect
  const repeatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section
      id="testimoni"
      className="overflow-hidden"
      style={{ background: "var(--section-alt-bg)" }}
    >
      <div className="max-w-[1400px] mx-auto px-4 py-20">
        <ScrollAnimation>
          <div className="accent-line" />
          <h2 className="section-title">Apa Kata Pelanggan</h2>
          <p className="section-subtitle">
            Kepuasan pelanggan adalah kebanggaan kami. Berikut testimoni dari
            pelanggan setia Tupang Service Elektronik.
          </p>
        </ScrollAnimation>

        <div className="relative mt-10">
          {/* Masking gradients for smooth entry/exit */}
          <div 
            className="absolute inset-y-0 left-0 w-20 sm:w-40 z-10 pointer-events-none"
            style={{ 
              background: "linear-gradient(to right, var(--section-alt-bg), transparent)" 
            }}
          />
          <div 
            className="absolute inset-y-0 right-0 w-20 sm:w-40 z-10 pointer-events-none"
            style={{ 
              background: "linear-gradient(to left, var(--section-alt-bg), transparent)" 
            }}
          />

          <div className="animate-marquee">
            {repeatedTestimonials.map((item, i) => (
              <div
                key={i}
                className="w-[300px] sm:w-[400px] mx-3 sm:mx-5 flex flex-col gap-4 rounded-3xl p-6 sm:p-8"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  boxShadow: "var(--shadow-md)",
                  flexShrink: 0,
                }}
              >
                {/* Quote icon */}
                <div
                  className="flex justify-between items-start"
                >
                  <Stars count={item.rating} />
                  <div
                    className="text-4xl font-serif opacity-10"
                    style={{ color: "var(--accent-primary)", lineHeight: 1 }}
                  >
                    &ldquo;
                  </div>
                </div>

                <p
                  className="text-sm sm:text-base leading-relaxed italic"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.text}
                </p>

                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-dashed border-gray-200 dark:border-gray-800">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xs"
                    style={{ background: "var(--accent-gradient)" }}
                  >
                    {item.name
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
                      {item.name}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
