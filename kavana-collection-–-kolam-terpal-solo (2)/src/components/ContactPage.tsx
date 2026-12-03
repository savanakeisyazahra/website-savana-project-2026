import { Clock, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FormEvent, useState } from 'react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  TIKTOK_HANDLE,
  TIKTOK_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
  WORKSHOP_ADDRESS,
} from '../data/catalog';

export function ContactPage() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [pondNeed, setPondNeed] = useState('Kolam Bulat Orchid D3 Full Set');
  const [message, setMessage] = useState('');
  const [preparedLink, setPreparedLink] = useState<string | null>(null);
  const [error, setError] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) {
      setError('Mohon isi nama dan kota/kecamatan tujuan terlebih dahulu.');
      return;
    }
    setError('');
    const text =
      `Halo Kavana Terpal, saya ingin konsultasi/memesan:\n` +
      `- Nama: ${name.trim()}\n` +
      `- Lokasi: ${city.trim()}\n` +
      `- Kebutuhan: ${pondNeed}\n` +
      (message.trim() ? `- Catatan: ${message.trim()}` : '');

    setPreparedLink(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`);
  };

  return (
    <section className="bg-water-surface py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block font-editorial text-lg leading-snug tracking-[0.01em] text-[#0284C7] sm:text-xl text-water-interactive cursor-default"
          >
            Kontak &amp; Workshop Sukoharjo
          </motion.p>
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="water-title-flow mt-1.5 text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl cursor-default"
          >
            Hubungi Kavana Terpal
          </motion.h1>
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="copy-water-hover mt-2 font-sans text-base font-normal leading-relaxed text-slate-700"
          >
            Kunjungi workshop kami di Desa Blimbing, Polokarto, Kabupaten Sukoharjo atau kirim
            kebutuhan ukuran kolam Anda untuk mendapatkan penawaran langsung.
          </motion.p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Workshop Details */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#B8D6F5] bg-white p-6 shadow-sm space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#094382]" aria-hidden="true" />
                <div>
                  <h2 className="water-heading-sharp text-sm font-bold uppercase tracking-wide">
                    Alamat Bengkel &amp; Pengambilan
                  </h2>
                  <p className="copy-water-hover mt-1 font-sans text-sm font-normal leading-relaxed text-slate-700">
                    {WORKSHOP_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#094382]" aria-hidden="true" />
                <div>
                  <h2 className="water-heading-sharp text-sm font-bold uppercase tracking-wide">
                    WhatsApp Resmi · Kavana Terpal
                  </h2>
                  <a
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                      'Halo Kavana Terpal, saya ingin konsultasi mengenai kolam terpal.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-water-link mt-1 inline-block font-display text-base font-semibold tabular-nums text-[#094382]"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#094382]" aria-hidden="true" />
                <div>
                  <h2 className="water-heading-sharp text-sm font-bold uppercase tracking-wide">
                    Jam Operasional
                  </h2>
                  <p className="copy-water-hover mt-1 font-sans text-sm font-normal leading-relaxed text-slate-700">
                    Senin – Sabtu: 08.00 – 17.00 WIB (Minggu janji temu khusus)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#094382]" aria-hidden="true" />
                <div>
                  <h2 className="water-heading-sharp text-sm font-bold uppercase tracking-wide">
                    Area Layanan COD &amp; Pasang
                  </h2>
                  <p className="copy-water-hover mt-1 font-sans text-sm font-normal leading-relaxed text-slate-700">
                    Sukoharjo, Kota Solo, Karanganyar, Boyolali, Klaten, dan Sragen. Luar daerah
                    dikirim via kargo terpal lipat hemat ongkir.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h2 className="water-heading-sharp text-sm font-bold uppercase tracking-wide">
                  Media Sosial Resmi
                </h2>
                <div className="mt-2.5 flex flex-col gap-2.5">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-water-link inline-flex w-fit items-center gap-2.5 font-sans text-sm font-normal text-[#062A56]"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-[#094382]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>
                      Instagram: <span className="font-display font-semibold">{INSTAGRAM_HANDLE}</span>
                    </span>
                  </a>

                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-water-link inline-flex w-fit items-center gap-2.5 font-sans text-sm font-normal text-[#062A56]"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-[#094382]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                    <span>
                      TikTok: <span className="font-display font-semibold">{TIKTOK_HANDLE}</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Consultation Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#B8D6F5] bg-white p-6 sm:p-8 shadow-sm lg:col-span-7"
          >
            <h2 className="water-heading-sharp text-xl font-bold tracking-tight">
              Formulir Konsultasi &amp; Pemesanan Cepat
            </h2>
            <p className="copy-water-hover mt-1 font-sans text-sm font-normal leading-relaxed text-slate-600">
              Isi ringkasan kebutuhan Anda lalu klik tombol kirim untuk meneruskan ke WhatsApp
              bengkel.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 font-sans text-xs font-normal text-red-700">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-sans text-xs font-medium text-slate-700"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setPreparedLink(null);
                    }}
                    placeholder="Contoh: Pak Hartono"
                    className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-city"
                    className="block font-sans text-xs font-medium text-slate-700"
                  >
                    Kota / Kecamatan
                  </label>
                  <input
                    id="contact-city"
                    type="text"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      setPreparedLink(null);
                    }}
                    placeholder="Contoh: Laweyan, Surakarta"
                    className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-need"
                  className="block font-sans text-xs font-medium text-slate-700"
                >
                  Kebutuhan Produk
                </label>
                <select
                  id="contact-need"
                  value={pondNeed}
                  onChange={(e) => {
                    setPondNeed(e.target.value);
                    setPreparedLink(null);
                  }}
                  className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] bg-white px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                >
                  <option value="Kolam Bulat Orchid D3 Full Set">Kolam Bulat Orchid D3 Full Set</option>
                  <option value="Kolam Bulat Orchid / Korea A20 (Terpal Saja)">
                    Kolam Bulat Orchid / Korea A20 (Terpal Saja)
                  </option>
                  <option value="Kolam Kotak Korea A15 / A20">Kolam Kotak Korea A15 / A20</option>
                  <option value="Terpal Lembaran Custom">Terpal Lembaran Custom</option>
                  <option value="Pengadaan Kelompok Tani / Proyek">
                    Pengadaan Kelompok Tani / Proyek
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="block font-sans text-xs font-medium text-slate-700"
                >
                  Ukuran / Jumlah / Catatan Tambahan
                </label>
                <textarea
                  id="contact-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setPreparedLink(null);
                  }}
                  placeholder="Contoh: Mau pesan 4 unit diameter 3m lengkap rangka wiremesh..."
                  className="mt-1 w-full rounded-lg border border-[#A8CEF5] p-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-water min-h-11 rounded-full bg-gradient-to-r from-[#094382] via-[#0B5BB5] to-[#0284C7] px-6 py-3 font-display text-sm font-semibold text-white shadow-sm cursor-pointer"
                >
                  Siapkan Pesan WhatsApp
                </button>

                {preparedLink && (
                  <a
                    href={preparedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-water inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 font-display text-sm font-semibold text-white hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Buka WhatsApp Sekarang</span>
                  </a>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
