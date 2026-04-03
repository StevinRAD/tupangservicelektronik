"use client";

import ScrollAnimation from "./ScrollAnimation";

const services = [
  {
    icon: "📺",
    title: "Service TV",
    desc: "Perbaikan TV LED, LCD, dan TV Tabung. Menangani masalah layar, suara, mainboard, dan komponen lainnya.",
  },
  {
    icon: "🔊",
    title: "Rakit & Service Audio",
    desc: "Spesialis perbaikan Mixer dan perakitan sistem audio: Amplifier, Speaker, hingga pembuatan Kotak Speaker kustom.",
  },
  {
    icon: "🏢",
    title: "Instalasi & Arsitektur Listrik",
    desc: "Perencanaan arsitektur kelistrikan bangunan, pemasangan titik listrik baru, panel, dan perbaikan konsleting.",
  },
  {
    icon: "🧊",
    title: "Service Kulkas & Freezer",
    desc: "Perbaikan kulkas dan freezer yang tidak dingin, bocor, berisik, atau masalah kelistrikan lainnya.",
  },
  {
    icon: "👕",
    title: "Service Mesin Cuci",
    desc: "Menangani kerusakan mesin cuci top loading & front loading. Perbaikan motor, drum, PCB, dan lainnya.",
  },
  {
    icon: "🔌",
    title: "Peralatan Elektronik Lain",
    desc: "Service Dispenser, Rice Cooker, Microwave, Kipas Angin, Pompa Air, dan elektronik rumah tangga lainnya.",
  },
];

export default function Services() {
  return (
    <section
      id="layanan"
      className="relative"
      style={{ background: "var(--section-alt-bg)" }}
    >
      <div className="section-container">
        <ScrollAnimation>
          <div className="accent-line" />
          <h2 className="section-title">Layanan Kami</h2>
          <p className="section-subtitle">
            Kami menyediakan berbagai layanan perbaikan dan perawatan elektronik
            dengan kualitas terjamin.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((svc, i) => (
            <ScrollAnimation key={i} delay={Math.min(i + 1, 6) as 1|2|3|4|5|6}>
              <div
                className="glass-card p-6 sm:p-8 h-full cursor-default"
                style={{ background: "var(--bg-card)", boxShadow: "var(--shadow-sm)" }}
              >
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-2xl text-2xl mb-5"
                  style={{
                    background: "var(--accent-primary)",
                    opacity: 0.1,
                    position: "relative",
                  }}
                >
                  <span
                    className="absolute"
                    style={{ fontSize: "1.75rem" }}
                  >
                    {/* empty bg */}
                  </span>
                </div>
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-2xl text-2xl mb-5 -mt-14"
                  style={{ position: "relative" }}
                >
                  {svc.icon}
                </div>
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {svc.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {svc.desc}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation className="mt-10">
          <div
            className="text-center py-4 px-6 rounded-xl text-sm"
            style={{
              background: "var(--bg-card)",
              color: "var(--text-muted)",
              border: "1px solid var(--border-accent)",
            }}
          >
            💡 <span className="font-medium" style={{ color: "var(--accent-primary)" }}>Catatan:</span>{" "}
            Biaya service disesuaikan dengan jenis dan tingkat kerusakan. Konsultasi gratis!
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
