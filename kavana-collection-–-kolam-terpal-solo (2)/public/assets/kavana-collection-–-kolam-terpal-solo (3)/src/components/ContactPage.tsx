import {
  AlertCircle,
  Calendar,
  Clock,
  Headset,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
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

type ContactTab = 'komplain' | 'konsultasi';

const PRODUCT_OPTIONS = [
  'Kolam Bulat Semikaret Full Set Wiremesh',
  'Kolam Bulat Orchid Full Set Wiremesh',
  'Kolam Bulat Tanpa Rangka + Karpet Talang',
  'Kolam Bulat Saja (Terpal Kolam Bulat)',
  'Kolam Terpal Kotak (A12 / A15 / A20 / Semikaret / Orchid)',
  'Terpal Lembaran Press Custom & Penutup',
  'Rangka Wiremesh / Karpet Talang / Central Drain',
] as const;

const SERVICE_OPTIONS = [
  'Garansi Sambungan Press / Rembes',
  'Service & Perbaikan Terpal di Workshop',
  'Klaim Kelengkapan (Ring Mata Ayam / Tali / Drain)',
  'Penukaran Ukuran / Koreksi Pengiriman',
  'Panduan Pemasangan Rangka & Karpet Talang',
] as const;

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatReadableDate(iso: string): string {
  if (!iso) return '-';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return dt.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function ContactPage() {
  const [activeTab, setActiveTab] = useState<ContactTab>('komplain');
  const shouldReduceMotion = useReducedMotion();

  // State Formulir Komplain Produk, Tanggal, Identitas & Service CS
  const [complaintDate, setComplaintDate] = useState<string>(getTodayIsoDate);
  const [purchaseDate, setPurchaseDate] = useState<string>('');
  const [complainantName, setComplainantName] = useState('');
  const [complainantPhone, setComplainantPhone] = useState('');
  const [complainantAddress, setComplainantAddress] = useState('');
  const [receiptCode, setReceiptCode] = useState('');
  const [complaintProduct, setComplaintProduct] = useState<string>(PRODUCT_OPTIONS[0]);
  const [serviceType, setServiceType] = useState<string>(SERVICE_OPTIONS[0]);
  const [complaintDetail, setComplaintDetail] = useState('');
  const [complaintError, setComplaintError] = useState('');
  const [preparedComplaintLink, setPreparedComplaintLink] = useState<string | null>(null);

  // State Formulir Konsultasi Pemesanan Cepat
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [pondNeed, setPondNeed] = useState('Kolam Bulat Orchid D3 Full Set');
  const [message, setMessage] = useState('');
  const [preparedOrderLink, setPreparedOrderLink] = useState<string | null>(null);
  const [orderError, setOrderError] = useState('');

  const handleComplaintSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !complaintDate ||
      !complainantName.trim() ||
      !complainantPhone.trim() ||
      !complaintDetail.trim()
    ) {
      setComplaintError(
        'Mohon lengkapi tanggal komplain, identitas nama, nomor WhatsApp, dan detail keluhan produk.'
      );
      return;
    }
    setComplaintError('');

    const ticketCode = `CS-${Math.floor(1000 + Math.random() * 9000)}`;
    const text =
      `*FORMULIR PENGADUAN & SERVICE CS — KAVANA TERPAL*\n` +
      `================================\n` +
      `No. Tiket CS      : #${ticketCode}\n` +
      `Tanggal Komplain  : ${formatReadableDate(complaintDate)}\n` +
      `Tanggal Beli/Terima: ${purchaseDate ? formatReadableDate(purchaseDate) : '-'}\n` +
      `--------------------------------\n` +
      `*IDENTITAS PENGADU*\n` +
      `Nama Lengkap      : ${complainantName.trim()}\n` +
      `No. WhatsApp      : ${complainantPhone.trim()}\n` +
      `Alamat / Kota     : ${complainantAddress.trim() || '-'}\n` +
      `No. Struk / Nota  : ${receiptCode.trim() || '-'}\n` +
      `--------------------------------\n` +
      `*PRODUK & SERVICE YANG DIAJUKAN*\n` +
      `Produk Dikomplain : ${complaintProduct}\n` +
      `Layanan / Service : ${serviceType}\n` +
      `Detail Keluhan    : ${complaintDetail.trim()}\n` +
      `================================\n` +
      `Mohon bantuannya tim CS Kavana Terpal untuk penanganan/service keluhan di atas. Terima kasih.`;

    setPreparedComplaintLink(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    );
  };

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) {
      setOrderError('Mohon isi nama dan kota/kecamatan tujuan terlebih dahulu.');
      return;
    }
    setOrderError('');
    const text =
      `Halo Kavana Terpal, saya ingin konsultasi/memesan:\n` +
      `- Nama: ${name.trim()}\n` +
      `- Lokasi: ${city.trim()}\n` +
      `- Kebutuhan: ${pondNeed}\n` +
      (message.trim() ? `- Catatan: ${message.trim()}` : '');

    setPreparedOrderLink(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`);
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
            Kontak Workshop &amp; Layanan Pengaduan CS
          </motion.p>
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="water-title-flow mt-1.5 text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl cursor-default"
          >
            Hubungi Kavana Terpal &amp; CS Pengaduan
          </motion.h1>
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="copy-water-hover mt-2 font-sans text-base font-normal leading-relaxed text-slate-700"
          >
            Sampaikan pengaduan produk, pengajuan service garansi, maupun konsultasi pemesanan
            kolam langsung ke CS resmi workshop kami di Polokarto, Sukoharjo.
          </motion.p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Kontak CS Pengaduan & Detail Workshop */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-5"
          >
            {/* Kartu Khusus Kontak CS Pengaduan & Garansi Service */}
            <div className="rounded-2xl border border-[#38BDF8] bg-gradient-to-br from-[#062A56] via-[#094382] to-[#0284C7] p-6 text-white shadow-lg shadow-[#094382]/20">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#7DD3FC]">
                  <Headset className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display text-xs font-semibold uppercase tracking-wider text-[#7DD3FC]">
                    Customer Service &amp; Purna Jual
                  </div>
                  <h2 className="mt-0.5 font-display text-lg font-bold tracking-tight text-white">
                    Kontak CS Pengaduan &amp; Service
                  </h2>
                </div>
              </div>

              <p className="mt-3 font-sans text-xs leading-relaxed text-sky-100/95 sm:text-sm">
                Ada kendala sambungan press, kekurangan kelengkapan, atau butuh perbaikan service
                terpal? Tim CS Kavana Terpal siap menindaklanjuti dengan cepat.
              </p>

              <div className="mt-4 space-y-2 rounded-xl bg-white/10 p-3.5 text-xs text-sky-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sky-200">Hotline CS WhatsApp</span>
                  <span className="font-display font-bold tabular-nums text-white">
                    {WHATSAPP_DISPLAY}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sky-200">Jam Respon CS</span>
                  <span className="font-medium text-white">Senin – Sabtu, 08.00 – 17.00 WIB</span>
                </div>
                <div className="flex items-center gap-1.5 pt-1 text-[#7DD3FC]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Garansi service sambungan press &amp; cek kualitas workshop</span>
                </div>
              </div>

              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  'Halo CS Pengaduan Kavana Terpal, saya ingin menyampaikan keluhan / pengajuan service produk.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-water mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-xs font-semibold text-[#062A56] hover:bg-[#E0F2FE]"
              >
                <MessageCircle className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                <span>Chat Langsung CS Pengaduan (WA)</span>
              </a>
            </div>

            {/* Kartu Info Bengkel & Sosial Media */}
            <div className="rounded-2xl border border-[#B8D6F5] bg-white p-6 shadow-sm space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#094382]" aria-hidden="true" />
                <div>
                  <h2 className="water-heading-sharp text-sm font-bold uppercase tracking-wide">
                    Alamat Bengkel &amp; Service Center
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

          {/* Kolom Kanan: Tab Komplain Produk & Service CS / Konsultasi Pemesanan */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#B8D6F5] bg-white p-6 sm:p-8 shadow-sm lg:col-span-7"
          >
            {/* Segmented Switcher */}
            <div
              role="tablist"
              aria-label="Jenis Formulir Kontak"
              className="grid grid-cols-1 gap-2 rounded-xl bg-[#EEF6FF] p-1.5 sm:grid-cols-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'komplain'}
                onClick={() => setActiveTab('komplain')}
                className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 font-display text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                  activeTab === 'komplain'
                    ? 'bg-gradient-to-r from-[#094382] to-[#0284C7] text-white shadow-xs'
                    : 'text-[#062A56] hover:bg-white/70'
                }`}
              >
                <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Komplain Produk &amp; Service CS</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'konsultasi'}
                onClick={() => setActiveTab('konsultasi')}
                className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 font-display text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                  activeTab === 'konsultasi'
                    ? 'bg-gradient-to-r from-[#094382] to-[#0284C7] text-white shadow-xs'
                    : 'text-[#062A56] hover:bg-white/70'
                }`}
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Konsultasi &amp; Pemesanan Cepat</span>
              </button>
            </div>

            {activeTab === 'komplain' ? (
              <div className="mt-6">
                <h2 className="water-heading-sharp text-xl font-bold tracking-tight">
                  Formulir Pengaduan Produk &amp; Layanan Service
                </h2>
                <p className="copy-water-hover mt-1 font-sans text-sm font-normal leading-relaxed text-slate-600">
                  Isi tanggal, identitas pengadu, produk terkait, serta jenis service yang
                  dibutuhkan agar laporan pengaduan langsung masuk ke WhatsApp CS Kavana Terpal.
                </p>

                <form onSubmit={handleComplaintSubmit} className="mt-6 space-y-4">
                  {complaintError && (
                    <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 font-sans text-xs font-normal text-red-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{complaintError}</span>
                    </div>
                  )}

                  {/* Tanggal Pengaduan & Tanggal Pembelian */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="comp-date"
                        className="flex items-center gap-1.5 font-sans text-xs font-medium text-slate-700"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                        <span>Tanggal Pengaduan *</span>
                      </label>
                      <input
                        id="comp-date"
                        type="date"
                        value={complaintDate}
                        onChange={(e) => {
                          setComplaintDate(e.target.value);
                          setPreparedComplaintLink(null);
                        }}
                        className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] bg-white px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="comp-buy-date"
                        className="flex items-center gap-1.5 font-sans text-xs font-medium text-slate-700"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                        <span>Tanggal Pembelian / Terima (Opsional)</span>
                      </label>
                      <input
                        id="comp-buy-date"
                        type="date"
                        value={purchaseDate}
                        onChange={(e) => {
                          setPurchaseDate(e.target.value);
                          setPreparedComplaintLink(null);
                        }}
                        className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] bg-white px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                      />
                    </div>
                  </div>

                  {/* Identitas Pengadu */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="comp-name"
                        className="block font-sans text-xs font-medium text-slate-700"
                      >
                        Identitas / Nama Lengkap Pengadu *
                      </label>
                      <input
                        id="comp-name"
                        type="text"
                        value={complainantName}
                        onChange={(e) => {
                          setComplainantName(e.target.value);
                          setPreparedComplaintLink(null);
                        }}
                        placeholder="Contoh: Pak Hendra"
                        className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="comp-phone"
                        className="block font-sans text-xs font-medium text-slate-700"
                      >
                        Nomor WhatsApp Pengadu *
                      </label>
                      <input
                        id="comp-phone"
                        type="tel"
                        value={complainantPhone}
                        onChange={(e) => {
                          setComplainantPhone(e.target.value);
                          setPreparedComplaintLink(null);
                        }}
                        placeholder="0831xxxxxxxx"
                        className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="comp-address"
                        className="block font-sans text-xs font-medium text-slate-700"
                      >
                        Alamat / Kota Domisili
                      </label>
                      <input
                        id="comp-address"
                        type="text"
                        value={complainantAddress}
                        onChange={(e) => {
                          setComplainantAddress(e.target.value);
                          setPreparedComplaintLink(null);
                        }}
                        placeholder="Contoh: Mojolaban, Sukoharjo"
                        className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="comp-receipt"
                        className="block font-sans text-xs font-medium text-slate-700"
                      >
                        No. Struk / Nota Pembelian (Opsional)
                      </label>
                      <input
                        id="comp-receipt"
                        type="text"
                        value={receiptCode}
                        onChange={(e) => {
                          setReceiptCode(e.target.value);
                          setPreparedComplaintLink(null);
                        }}
                        placeholder="Contoh: #KT-20261209-1042"
                        className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                      />
                    </div>
                  </div>

                  {/* Produk & Pilihan Service */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="comp-product"
                        className="block font-sans text-xs font-medium text-slate-700"
                      >
                        Produk yang Dikomplain *
                      </label>
                      <select
                        id="comp-product"
                        value={complaintProduct}
                        onChange={(e) => {
                          setComplaintProduct(e.target.value);
                          setPreparedComplaintLink(null);
                        }}
                        className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] bg-white px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                      >
                        {PRODUCT_OPTIONS.map((prod) => (
                          <option key={prod} value={prod}>
                            {prod}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="comp-service"
                        className="block font-sans text-xs font-medium text-slate-700"
                      >
                        Layanan / Service yang Diajukan *
                      </label>
                      <select
                        id="comp-service"
                        value={serviceType}
                        onChange={(e) => {
                          setServiceType(e.target.value);
                          setPreparedComplaintLink(null);
                        }}
                        className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] bg-white px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                      >
                        {SERVICE_OPTIONS.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="comp-detail"
                      className="block font-sans text-xs font-medium text-slate-700"
                    >
                      Uraian Komplain / Keluhan Produk *
                    </label>
                    <textarea
                      id="comp-detail"
                      rows={3}
                      value={complaintDetail}
                      onChange={(e) => {
                        setComplaintDetail(e.target.value);
                        setPreparedComplaintLink(null);
                      }}
                      placeholder="Jelaskan bagian yang bermasalah (misal: sambungan press dinding sisi kiri rembes, jumlah mata ayam kurang, atau permintaan jadwal service)..."
                      className="mt-1 w-full rounded-lg border border-[#A8CEF5] p-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="btn-water inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#094382] via-[#0B5BB5] to-[#0284C7] px-6 py-3 font-display text-sm font-semibold text-white shadow-sm cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Siapkan &amp; Kirim Komplain ke WA CS</span>
                    </button>

                    {preparedComplaintLink && (
                      <a
                        href={preparedComplaintLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-water inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 font-display text-sm font-semibold text-white hover:bg-emerald-800"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Kirim Sekarang ke WhatsApp CS</span>
                      </a>
                    )}
                  </div>
                </form>
              </div>
            ) : (
              <div className="mt-6">
                <h2 className="water-heading-sharp text-xl font-bold tracking-tight">
                  Formulir Konsultasi &amp; Pemesanan Cepat
                </h2>
                <p className="copy-water-hover mt-1 font-sans text-sm font-normal leading-relaxed text-slate-600">
                  Isi ringkasan kebutuhan Anda lalu klik tombol kirim untuk meneruskan ke WhatsApp
                  bengkel.
                </p>

                <form onSubmit={handleOrderSubmit} className="mt-6 space-y-4">
                  {orderError && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 font-sans text-xs font-normal text-red-700">
                      {orderError}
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
                          setPreparedOrderLink(null);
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
                          setPreparedOrderLink(null);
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
                        setPreparedOrderLink(null);
                      }}
                      className="mt-1 min-h-11 w-full rounded-lg border border-[#A8CEF5] bg-white px-3.5 font-sans text-sm font-normal text-[#062A56] focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                    >
                      <option value="Kolam Bulat Orchid D3 Full Set">
                        Kolam Bulat Orchid D3 Full Set
                      </option>
                      <option value="Kolam Bulat Semikaret Full Set">
                        Kolam Bulat Semikaret Full Set
                      </option>
                      <option value="Kolam Bulat Tanpa Rangka + Karpet Talang">
                        Kolam Bulat Tanpa Rangka + Karpet Talang
                      </option>
                      <option value="Kolam Terpal Kotak A12 / A15 / A20">
                        Kolam Terpal Kotak A12 / A15 / A20
                      </option>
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
                        setPreparedOrderLink(null);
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

                    {preparedOrderLink && (
                      <a
                        href={preparedOrderLink}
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
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
