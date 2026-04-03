"use client";

import ScrollAnimation from "./ScrollAnimation";

export default function Contact() {
  return (
    <section id="kontak" style={{ background: "var(--bg-primary)" }}>
      <div className="section-container">
        <ScrollAnimation>
          <div className="accent-line" />
          <h2 className="section-title">Hubungi Kami</h2>
          <p className="section-subtitle">
            Siap melayani Anda! Hubungi kami untuk konsultasi gratis atau
            kunjungi langsung lokasi kami.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Contact Info */}
          <ScrollAnimation animation="slide-left">
            <div className="space-y-6">
              {/* WhatsApp Card */}
              <a
                href="https://wa.me/6282162703047?text=Halo%20Tupang%20Service%2C%20saya%20ingin%20konsultasi%20service%20elektronik"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl transition-all duration-300 hover:scale-[1.02] group"
                style={{
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  boxShadow: "0 4px 20px rgba(37, 211, 102, 0.3)",
                }}
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div className="text-white">
                  <div className="text-xs opacity-80">Chat via WhatsApp</div>
                  <div className="text-xl font-bold">082162703047</div>
                  <div className="text-xs opacity-80 group-hover:opacity-100 transition-opacity">
                    Klik untuk chat langsung →
                  </div>
                </div>
              </a>

              {/* Phone */}
              <div
                className="flex items-center gap-4 p-5 rounded-2xl"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(14,165,233,0.1)" }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>Telepon</div>
                  <div className="font-bold" style={{ color: "var(--text-primary)" }}>
                    082162703047
                  </div>
                </div>
              </div>

              {/* Address */}
              <a
                href="https://maps.app.goo.gl/AD65ASLSzWFBDAR58"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 rounded-2xl transition-all duration-300 hover:shadow-md"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(14,165,233,0.1)" }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>Alamat</div>
                  <div className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
                    Tupang Service Electronic
                  </div>
                  <div className="text-xs mt-1" style={{ color: "var(--accent-primary)" }}>
                    Lihat di Google Maps →
                  </div>
                </div>
              </a>

              {/* Hours */}
              <div
                className="flex items-center gap-4 p-5 rounded-2xl"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(14,165,233,0.1)" }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>Jam Operasional</div>
                  <div className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
                    Senin - Sabtu: 08:00 - 18:00
                  </div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                    Minggu: Tutup
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>

          {/* Right - Map */}
          <ScrollAnimation animation="slide-right">
            <div
              className="rounded-3xl overflow-hidden h-full min-h-[400px]"
              style={{
                border: "1px solid var(--border-color)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.766085914211!2d101.9338856!3d0.2931838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d5e77ff225f481%3A0x67f3b361692ded4!2sTupang%20Service%20Electronic!5e0!3m2!1sid!2sid!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Tupang Service Elektronik"
              />
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
