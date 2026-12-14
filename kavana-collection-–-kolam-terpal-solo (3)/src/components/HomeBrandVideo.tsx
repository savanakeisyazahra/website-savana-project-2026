import {
  ArrowRight,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PageId } from '../types/navigation';

interface HomeBrandScene {
  id: string;
  chapter: string;
  eyebrow: string;
  title: string;
  description: string;
  highlight: string;
  image: string;
  alt: string;
}

const BRAND_SCENES: HomeBrandScene[] = [
  {
    id: 'scene-kavana-intro',
    chapter: '01',
    eyebrow: 'Profil Kavana Terpal · Sukoharjo',
    title: 'Kolam Terpal Berkualitas untuk Budidaya Modern',
    description:
      'Diproses langsung di workshop Polokarto, Sukoharjo dengan material pilihan sehingga kolam kokoh, rapi, dan tahan bertahun-tahun.',
    highlight: 'Orchid · Semikaret · Korea A5–A20',
    image: '/src/assets/images/hero_kolam_outdoor_biru_1796188822116.jpg',
    alt: 'Kolam terpal bulat biru rangka wiremesh Kavana Terpal di luar ruangan',
  },
  {
    id: 'scene-kavana-material',
    chapter: '02',
    eyebrow: 'Seleksi Bahan Baku',
    title: 'Pilihan Terpal Asli Mulai A5 Hingga Orchid Grade Tertinggi',
    description:
      'Setiap gulungan terpal dicek ketebalan dan kelenturannya agar aman untuk ikan lele, nila, gurame, maupun sistem bioflok intensif.',
    highlight: 'Harga Jujur Rp9.500 – Rp28.000 / m²',
    image: '/src/assets/images/proses_bahan_terpal_kavana_1796887961288.jpg',
    alt: 'Stok gulungan bahan terpal biru, oren-biru A12, dan hijau A20 di rak workshop Kavana Terpal',
  },
  {
    id: 'scene-kavana-press',
    chapter: '03',
    eyebrow: 'Presisi Pengerjaan',
    title: 'Sambungan Press Pemanas Ganda 100% Kedap Air',
    description:
      'Dikerjakan menggunakan mesin press frekuensi tinggi tanpa jahitan tembus, mencegah rembesan walau menampung ribuan liter air.',
    highlight: 'Garansi Sambungan Press Rapi',
    image: '/src/assets/images/proses_press_pemanas_terpal_1796887960175.jpg',
    alt: 'Proses penyambungan terpal menggunakan mesin press pemanas di workshop Kavana Terpal',
  },
  {
    id: 'scene-kavana-varian',
    chapter: '04',
    eyebrow: 'Custom Ukuran & Bentuk',
    title: 'Tersedia Bulat Fullset, Tanpa Rangka Talang, Kotak & Lembaran',
    description:
      'Bebas pilih ukuran standar D1 t50 sampai D5 tinggi 1,1m atau pesan dimensi custom kotak maupun lembaran tutup sesuai lahan Anda.',
    highlight: 'D1 t50 (300rb) – D5 (2,2jt) Fullset',
    image: '/src/assets/images/kotak_oren_biru_1796225802906.jpg',
    alt: 'Kolam terpal kotak warna oren kemerahan dan biru bahan Korea A12 Kavana Terpal',
  },
  {
    id: 'scene-kavana-ready',
    chapter: '05',
    eyebrow: 'Layanan Antar & Pasang',
    title: 'Siap Tebar Benih dengan Layanan COD Solo Raya & Kargo',
    description:
      'Tim kami siap mengantar sekaligus memasang unit kolam di Solo Raya, serta mengirim paket ringkas hemat ongkir ke seluruh Indonesia.',
    highlight: 'Polokarto, Sukoharjo · Jawa Tengah',
    image: '/src/assets/images/proses_isi_air_kolam_siap_1796887960134.jpg',
    alt: 'Kolam terpal bulat Orchid biru terisi air jernih siap budidaya',
  },
];

interface HomeBrandVideoProps {
  onNavigate: (page: PageId) => void;
}

export function HomeBrandVideo({ onNavigate }: HomeBrandVideoProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BRAND_SCENES.length);
    }, 4400);
    return () => window.clearInterval(timer);
  }, [isPlaying, shouldReduceMotion]);

  const current = BRAND_SCENES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + BRAND_SCENES.length) % BRAND_SCENES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % BRAND_SCENES.length);
  };

  return (
    <section className="relative overflow-hidden border-t border-[#BAE6FD] bg-gradient-to-b from-white via-[#F1F8FF] to-white py-14 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-radial from-[#38BDF8]/18 to-transparent blur-3xl animate-water-caustic"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="inline-block font-editorial text-lg leading-snug tracking-[0.01em] text-[#0284C7] sm:text-xl text-water-interactive cursor-default">
              Video Profil · Kavana Terpal
            </p>
            <h2 className="water-title-flow mt-1 text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl cursor-default">
              Cerita Kualitas &amp; Keunggulan Kolam Kami
            </h2>
          </div>

          <p className="copy-water-hover max-w-md font-sans text-sm font-normal leading-relaxed text-slate-600">
            Putar tayangan singkat untuk melihat bahan asli, pengerjaan press pemanas, hingga kolam
            siap tebar benih.
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 overflow-hidden rounded-2xl border border-[#7CC4FA]/80 bg-gradient-to-br from-[#041D3D] via-[#063168] to-[#0B519F] text-white shadow-[0_24px_48px_-18px_rgba(9,67,130,0.38)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
            {/* Area Visual Sinematik Full-Bleed Tanpa Tulisan di Dalam Gambar */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#062A56] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  referrerPolicy="no-referrer"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0.35,
                          scale: 1.09,
                          x: activeIndex % 2 === 0 ? -10 : 10,
                        }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, scale: 1.0, x: 0 }
                  }
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.3 }}
                  transition={{ duration: 1.05, ease: 'easeOut' }}
                  className="h-full w-full object-cover contrast-[1.06] saturate-[1.12]"
                />
              </AnimatePresence>
            </div>

            {/* Panel Narasi, Kontrol & Daftar Adegan Bersih di Samping / Bawah Gambar */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                {/* Timeline Bar Multi-Segmen */}
                <div className="flex gap-1.5">
                  {BRAND_SCENES.map((scene, idx) => (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Putar adegan ${scene.chapter}: ${scene.title}`}
                      className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20 cursor-pointer"
                    >
                      <div
                        className={`h-full rounded-full bg-[#38BDF8] transition-all ${
                          idx < activeIndex
                            ? 'w-full'
                            : idx === activeIndex
                              ? isPlaying && !shouldReduceMotion
                                ? 'w-full duration-[4400ms] ease-linear'
                                : 'w-2/3'
                              : 'w-0 duration-150'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {/* Kontrol Pemutaran & Chapter */}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="font-display text-xs font-semibold uppercase tracking-wider text-[#7DD3FC]">
                    Adegan {current.chapter} / 0{BRAND_SCENES.length}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Adegan sebelumnya"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#0284C7] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      aria-label={isPlaying ? 'Jeda video beranda' : 'Putar video beranda'}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0284C7] px-3.5 font-display text-xs font-semibold text-white hover:bg-[#0EA5E9] transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Jeda</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Putar</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Adegan berikutnya"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#0284C7] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Judul & Narasi Adegan Aktif */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5"
                  >
                    <div className="font-editorial text-lg text-[#BAE6FD]">
                      {current.eyebrow}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                      {current.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-sm font-normal leading-relaxed text-sky-100/90">
                      {current.description}
                    </p>
                    <div className="mt-4 border-l-2 border-[#38BDF8] pl-3 font-display text-xs font-semibold tracking-wide text-[#7DD3FC]">
                      {current.highlight}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Pemilih Adegan & Tombol Aksi */}
              <div className="mt-6 border-t border-white/15 pt-5">
                <div className="grid grid-cols-5 gap-2">
                  {BRAND_SCENES.map((scene, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Pilih ${scene.title}`}
                        className={`relative aspect-[16/10] overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                          active
                            ? 'border-[#38BDF8] ring-2 ring-[#38BDF8]/40 scale-[1.03]'
                            : 'border-white/20 opacity-70 hover:opacity-100 hover:border-[#7DD3FC]'
                        }`}
                      >
                        <img
                          src={scene.image}
                          alt={scene.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('produk')}
                    className="btn-water group inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 font-display text-xs font-semibold text-[#062A56] hover:bg-[#E0F2FE] whitespace-nowrap cursor-pointer"
                  >
                    <span>Lihat Produk</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('kalkulator')}
                    className="btn-water inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-2 font-display text-xs font-semibold text-white hover:bg-white/20 whitespace-nowrap cursor-pointer"
                  >
                    <Calculator className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    <span>Hitung Harga</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
