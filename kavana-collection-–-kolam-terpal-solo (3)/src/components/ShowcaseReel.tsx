import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CalculatorPreset } from '../data/catalog';

interface ReelSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  materialSpec: string;
  priceTag: string;
  image: string;
  alt: string;
  preset: CalculatorPreset;
}

const COMPANY_REEL_SLIDES: ReelSlide[] = [
  {
    id: 'reel-fullset-biru',
    badge: 'Varian Terlaris · Full Set Wiremesh',
    title: 'Kolam Bulat Biru Full Set Wiremesh (D1 t50 – D5)',
    subtitle:
      'Kolam bulat terlaris lengkap dengan rangka besi wiremesh M6 anti-karat, dinding karpet talang tebal, dan saluran pembuangan central drain.',
    materialSpec: 'Semikaret / Orchid (0.48–0.50 mm)',
    priceTag: 'Mulai Rp300.000 (D1 t50)',
    image: '/src/assets/images/kolam_bulat_fullset_1796222956173.jpg',
    alt: 'Kolam bulat biru full set wiremesh dan karpet talang Kavana Terpal',
    preset: {
      shape: 'bulat',
      bulatPackage: 'fullset',
      diameter: 3,
      height: 1.1,
      materialId: 'semikaret',
      includeDrain: true,
    },
  },
  {
    id: 'reel-karpet-talang',
    badge: 'Kolam Tanpa Rangka · Karpet Talang',
    title: 'Kolam Bulat Karpet Talang Kokoh Tanpa Besi',
    subtitle:
      'Dinding karpet talang tebal menjaga kolam tetap tegak menahan tekanan air penuh meski tanpa rangka besi—lebih ringan dan hemat ongkir.',
    materialSpec: 'Terpal Press + Karpet Talang Tebal',
    priceTag: 'Bahan Rp27rb–28rb / m²',
    image: '/src/assets/images/kolam_bulat_talang_1796224338592.jpg',
    alt: 'Kolam bulat tanpa rangka dengan dinding karpet talang tebal',
    preset: {
      shape: 'bulat',
      bulatPackage: 'tanpa-rangka',
      diameter: 1.5,
      height: 0.6,
      materialId: 'semikaret',
      includeDrain: false,
    },
  },
  {
    id: 'reel-kotak-oren',
    badge: 'Bahan Korea A12 · 11,5rb/m²',
    title: 'Kolam Terpal Kotak Oren Kemerahan – Biru',
    subtitle:
      'Perpaduan warna oren kemerahan cerah di bagian dalam dan biru kokoh di bagian luar dengan lipatan sudut press anti bocor.',
    materialSpec: 'Korea PE A12 (0.28 mm)',
    priceTag: 'Rp11.500 / m²',
    image: '/src/assets/images/kotak_oren_biru_1796225802906.jpg',
    alt: 'Kolam terpal kotak warna oren kemerahan di dalam dan biru di luar bahan A12',
    preset: {
      shape: 'kotak',
      length: 2,
      width: 2,
      height: 0.5,
      materialId: 'a12',
    },
  },
  {
    id: 'reel-lembaran-hijau',
    badge: 'Bahan Korea A20 · 13,5rb/m²',
    title: 'Terpal Lembaran Press Custom Hijau Tua',
    subtitle:
      'Anyaman PE ekstra tebal warna hijau tua dengan lipatan tali tampar dan ring mata ayam untuk tutup truk, jemur, atau alas bak.',
    materialSpec: 'Korea PE A20 Ultra (0.42 mm)',
    priceTag: 'Rp13.500 / m²',
    image: '/assets/aistudio/lembaran_d61b900d.jpeg',
    alt: 'Terpal lembaran press custom warna hijau tua bahan Korea A20',
    preset: {
      shape: 'lembaran',
      length: 4,
      width: 6,
      materialId: 'a20',
    },
  },
  {
    id: 'reel-skala-usaha',
    badge: 'Produksi Solo Raya · D1 t50 s/d D5',
    title: 'Siap Layani Skala Rumahan Hingga Sentra Bioflok',
    subtitle:
      'Dikerjakan oleh workshop Kavana Terpal Polokarto Sukoharjo dengan sambungan mesin press pemanas frekuensi tinggi.',
    materialSpec: 'Orchid Original (5–7 Tahun)',
    priceTag: 'Rp28.000 / m²',
    image: '/src/assets/images/ragam_ukuran_kolam_1796222958320.jpg',
    alt: 'Barisan kolam bulat berbagai ukuran D1 hingga D5 siap budidaya',
    preset: {
      shape: 'bulat',
      bulatPackage: 'fullset',
      diameter: 4,
      height: 1.1,
      materialId: 'orchid',
      includeDrain: true,
    },
  },
];

const REFERENCE_GALLERY: ReelSlide[] = [
  {
    id: 'ref-talang-hijau',
    badge: 'Referensi Karpet Talang',
    title: 'Kolam Bulat Karpet Talang Tanpa Rangka',
    subtitle:
      'Kombinasi terpal press bulat dengan dinding karpet talang bergelombang agar berdiri tegak dan stabil tanpa rangka besi.',
    materialSpec: 'Semikaret + Karpet Talang',
    priceTag: 'Hemat Ongkir',
    image: '/src/assets/images/kolam_bulat_talang_1796224338592.jpg',
    alt: 'Kolam bulat dengan dinding karpet talang tebal tanpa rangka besi',
    preset: {
      shape: 'bulat',
      bulatPackage: 'tanpa-rangka',
      diameter: 1.5,
      height: 0.6,
      materialId: 'semikaret',
      includeDrain: false,
    },
  },
  {
    id: 'ref-talang-roll',
    badge: 'Paket Siap Pasang',
    title: 'Terpal Bulat + Gulungan Karpet Talang',
    subtitle:
      'Dikirim ringkas dalam bentuk gulungan rapi siap pasang di pekarangan rumah maupun lahan budidaya.',
    materialSpec: 'Gulungan Ringkas',
    priceTag: 'Siap Kirim Kargo',
    image: '/src/assets/images/terpal_bulat_talang_1796222955905.jpg',
    alt: 'Terpal kolam bulat beserta gulungan karpet talang',
    preset: {
      shape: 'bulat',
      bulatPackage: 'tanpa-rangka',
      diameter: 2,
      height: 1.1,
      materialId: 'semikaret',
      includeDrain: false,
    },
  },
  {
    id: 'ref-kotak-oren-biru',
    badge: 'Referensi A12 · Oren–Biru',
    title: 'Kolam Kotak Oren Kemerahan – Biru',
    subtitle:
      'Tampilan warna khas A12 yang cerah dan rapi dengan lipatan sudut terpal utuh tanpa jahitan tembus.',
    materialSpec: 'Korea A12',
    priceTag: 'Rp11.500 / m²',
    image: '/src/assets/images/kotak_oren_biru_1796225802906.jpg',
    alt: 'Kolam terpal kotak warna oren kemerahan di dalam dan biru di luar',
    preset: {
      shape: 'kotak',
      length: 2,
      width: 2,
      height: 0.5,
      materialId: 'a12',
    },
  },
  {
    id: 'ref-lembaran-hijau-a20',
    badge: 'Referensi A20 · Hijau Tua',
    title: 'Terpal Lembaran Hijau Tua A20',
    subtitle:
      'Pilihan warna hijau tua berbahan Korea A20 yang lebih tebal untuk ketahanan cuaca luar ruangan.',
    materialSpec: 'Korea A20',
    priceTag: 'Rp13.500 / m²',
    image: '/assets/aistudio/lembaran_d61b900d.jpeg',
    alt: 'Lipatan terpal lembaran warna hijau tua bahan A20',
    preset: {
      shape: 'lembaran',
      length: 4,
      width: 6,
      materialId: 'a20',
    },
  },
  {
    id: 'ref-bulat-oren-biru',
    badge: 'Referensi Bulat Saja · A12',
    title: 'Terpal Kolam Bulat Saja Oren – Biru',
    subtitle:
      'Terpal kolam bulat saja siap pakai dengan lubang mata ayam keliling untuk dipasang pada rangka Anda.',
    materialSpec: 'Korea A12',
    priceTag: 'Rp11.500 / m²',
    image: '/src/assets/images/kolam_bulat_oren_1796224340860.jpg',
    alt: 'Terpal kolam bulat saja warna oren kemerahan dan biru',
    preset: {
      shape: 'bulat',
      bulatPackage: 'terpal-saja',
      diameter: 2,
      height: 1.1,
      materialId: 'a12',
      includeDrain: false,
    },
  },
];

interface ShowcaseReelProps {
  onOpenInCalculator?: (preset: CalculatorPreset) => void;
}

export function ShowcaseReel({ onOpenInCalculator }: ShowcaseReelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeRefIndex, setActiveRefIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % COMPANY_REEL_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, shouldReduceMotion]);

  const currentSlide = COMPANY_REEL_SLIDES[activeIndex];
  const activeRef = REFERENCE_GALLERY[activeRefIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + COMPANY_REEL_SLIDES.length) % COMPANY_REEL_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % COMPANY_REEL_SLIDES.length);
  };

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Kiri: Video Produk Terpal Animasi Halus (Full Gambar di Atas, Tulisan & Spesifikasi di Bawah) */}
      <div className="flex flex-col overflow-hidden rounded-2xl border border-[#7CC4FA]/80 bg-[#041D3D] text-white shadow-lg shadow-[#094382]/15 lg:col-span-7">
        {/* Area Gambar Full-Bleed Tanpa Teks di Dalam Gambar */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#062A56]">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSlide.id}
              src={currentSlide.image}
              alt={currentSlide.alt}
              referrerPolicy="no-referrer"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0.35, scale: 1.08, x: activeIndex % 2 === 0 ? -10 : 10 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1.0, x: 0 }
              }
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.3 }}
              transition={{ duration: 0.95, ease: 'easeOut' }}
              className="h-full w-full object-cover contrast-[1.05] saturate-[1.08]"
            />
          </AnimatePresence>
        </div>

        {/* Bilah Progres & Panel Keterangan Bersih di Bawah Gambar */}
        <div className="flex flex-1 flex-col justify-between bg-gradient-to-br from-[#041D3D] via-[#063168] to-[#0B519F] p-5 sm:p-6">
          <div>
            {/* Bilah Progres Video Showcase Produk */}
            <div className="flex gap-1.5">
              {COMPANY_REEL_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Putar slide ${slide.title}`}
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20 cursor-pointer"
                >
                  <div
                    className={`h-full rounded-full bg-[#38BDF8] transition-all ${
                      idx < activeIndex
                        ? 'w-full'
                        : idx === activeIndex
                          ? isPlaying && !shouldReduceMotion
                            ? 'w-full duration-[4500ms] ease-linear'
                            : 'w-1/2'
                          : 'w-0 duration-150'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-[#7DD3FC]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{currentSlide.badge}</span>
              </span>

              <div className="flex items-center gap-1.5">
                <span className="mr-1 font-sans text-xs tabular-nums text-sky-200/80">
                  {activeIndex + 1} / {COMPANY_REEL_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Slide sebelumnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#0284C7] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Jeda tayangan' : 'Putar tayangan'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#0284C7] transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Slide berikutnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#0284C7] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                  {currentSlide.title}
                </h3>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-sky-100/90 sm:text-sm">
                  {currentSlide.subtitle}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-white/10 px-4 py-2.5 text-xs">
                  <div>
                    <div className="text-sky-200/80">Bahan &amp; Ketebalan</div>
                    <div className="mt-0.5 font-display font-semibold text-white">
                      {currentSlide.materialSpec}
                    </div>
                  </div>
                  <div>
                    <div className="text-sky-200/80">Estimasi Tarif</div>
                    <div className="mt-0.5 font-display font-semibold tabular-nums text-[#7DD3FC]">
                      {currentSlide.priceTag}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
            <div className="flex items-center gap-1.5">
              {COMPANY_REEL_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Pilih produk ${slide.title}`}
                  className={`h-8 w-8 rounded-full font-display text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#38BDF8] text-[#041D3D]'
                      : 'bg-white/10 text-sky-100 hover:bg-white/20'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>

            {onOpenInCalculator && (
              <button
                type="button"
                onClick={() => onOpenInCalculator(currentSlide.preset)}
                className="btn-water inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-5 py-2 font-display text-xs font-semibold text-[#062A56] hover:bg-[#E0F2FE] whitespace-nowrap cursor-pointer"
              >
                <Calculator className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                <span>Hitung Model Ini di Kalkulator</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Kanan: Referensi Kolam Bulat Karpet Talang & Pilihan Warna (Full Gambar di Atas, Tulisan di Bawah) */}
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#BAE6FD] bg-white/95 shadow-sm lg:col-span-5">
        <div>
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8F2FC]">
            <img
              src={activeRef.image}
              alt={activeRef.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover contrast-[1.05] saturate-[1.08] transition-all duration-300"
            />
          </div>

          <div className="p-5 pb-3">
            <span className="inline-block font-sans text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
              {activeRef.badge}
            </span>
            <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#062A56]">
              {activeRef.title}
            </h3>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-600 sm:text-sm">
              {activeRef.subtitle}
            </p>
          </div>
        </div>

        <div className="px-5 pb-5">
          <div className="grid grid-cols-5 gap-2">
            {REFERENCE_GALLERY.map((item, idx) => {
              const active = idx === activeRefIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveRefIndex(idx)}
                  aria-label={`Lihat referensi ${item.title}`}
                  className={`aspect-square overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                    active
                      ? 'border-[#0284C7] ring-2 ring-[#38BDF8]/50 scale-[1.04]'
                      : 'border-[#CBD5E1] opacity-75 hover:opacity-100 hover:border-[#0284C7]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          {onOpenInCalculator && (
            <button
              type="button"
              onClick={() => onOpenInCalculator(activeRef.preset)}
              className="btn-water mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#094382] to-[#0284C7] px-4 py-2 font-display text-xs font-semibold text-white cursor-pointer"
            >
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hitung Harga Referensi Ini</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
