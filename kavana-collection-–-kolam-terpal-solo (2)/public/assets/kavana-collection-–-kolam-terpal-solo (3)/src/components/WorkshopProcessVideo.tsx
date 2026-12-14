import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  materialUsed: string;
  summary: string;
  techniqueNote: string;
  image: string;
  alt: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'step-bahan',
    stepNumber: '01',
    title: 'Pemilihan Bahan Baku Terpal Asli',
    materialUsed: 'Orchid 0.50mm · Semikaret 0.48mm · Korea PE A12–A20',
    summary:
      'Kolam terpal dibuat dari lembaran PVC semi-karet (Orchid & Semikaret) atau PE Korea berlapis laminasi anti-UV yang aman untuk kulit ikan dan bebas bau bahan kimia tajam.',
    techniqueNote:
      'Setiap bahan dicek ketebalan mikron dan kelenturannya sebelum dipotong sesuai pola diameter atau panjang kolam.',
    image: '/src/assets/images/proses_bahan_terpal_kavana_1796887961288.jpg',
    alt: 'Gulungan bahan baku terpal biru semi-karet, oren-biru A12, dan hijau tua A20 di workshop Kavana Terpal',
  },
  {
    id: 'step-press',
    stepNumber: '02',
    title: 'Pemotongan Pola & Press Pemanas Frekuensi Tinggi',
    materialUsed: 'Mesin Press Pemanas Ganda (High-Frequency Welding)',
    summary:
      'Lembaran dinding dan alas kolam disatukan memakai mesin press pemanas hingga melebur menyatu sempurna—bukan dijahit benang—sehingga sambungan tidak meninggalkan lubang jarum yang bisa merembes.',
    techniqueNote:
      'Lebar sambungan press dibuat rangkap untuk menahan tekanan ribuan liter air kolam bioflok.',
    image: '/src/assets/images/proses_press_pemanas_terpal_1796887960175.jpg',
    alt: 'Proses penyambungan terpal kolam menggunakan mesin press pemanas di workshop Kavana Terpal',
  },
  {
    id: 'step-finishing',
    stepNumber: '03',
    title: 'Lipat Tali Tampar & Ring Mata Ayam Kuningan',
    materialUsed: 'Tali Tampar Penguat + Ring Mata Ayam Anti Karat',
    summary:
      'Bagian bibir atas terpal dilipat ganda membungkus tali tampar tebal, lalu dipasang ring mata ayam berjarak rapi agar tarikan ke rangka besi atau patok tetap kokoh dan tidak mudah robek.',
    techniqueNote:
      'Pada kolam kotak atau lembaran, sudut dilipat press utuh tanpa potongan yang melemahkan sisi.',
    image: '/assets/aistudio/lembaran_d61b900d.jpeg',
    alt: 'Detail finishing tepi terpal dengan lipatan tali tampar dan ring mata ayam yang rapi',
  },
  {
    id: 'step-rangka',
    stepNumber: '04',
    title: 'Perakitan Rangka Wiremesh M6 & Karpet Talang',
    materialUsed: 'Besi Wiremesh SNI + Karpet Talang Pelindung Dinding',
    summary:
      'Untuk paket full set, rangka wiremesh M6 dibentuk melingkar dan dikunci klem kuat. Di sisi dalamnya dipasang karpet talang tebal agar permukaan besi tidak bersentuhan langsung dengan terpal.',
    techniqueNote:
      'Untuk varian Tanpa Rangka, karpet talang tebal bergelombang berdiri sendiri menopang dinding terpal bulat.',
    image: '/src/assets/images/proses_pasang_rangka_wiremesh_1796887961365.jpg',
    alt: 'Pemasangan rangka besi wiremesh melingkar yang dilapisi karpet talang hitam di bagian dalam',
  },
  {
    id: 'step-uji-air',
    stepNumber: '05',
    title: 'Pemasangan Drainase & Uji Isi Air Penuh',
    materialUsed: 'Central Drain PVC + Ikat Keliling Siap Tebar Benih',
    summary:
      'Terpal dipasang ke dalam rangka, lubang pembuangan central drain dirapatkan dengan karet seal, tali diikat keliling pada ring mata ayam, lalu kolam diisi air secara bertahap agar lipatan dasar meregang sempurna.',
    techniqueNote:
      'Setelah pengecekan kelayakan dan bebas rembesan, kolam siap dipakai untuk budidaya lele, nila, gurame, maupun koi.',
    image: '/src/assets/images/proses_isi_air_kolam_siap_1796887960134.jpg',
    alt: 'Kolam terpal bulat biru rangka wiremesh dan karpet talang telah terisi air penuh siap digunakan',
  },
];

export function WorkshopProcessVideo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPlaying, shouldReduceMotion]);

  const current = PROCESS_STEPS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
  };

  return (
    <div className="mt-14 border-t border-[#C6DFF7] pt-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="inline-block font-editorial text-lg leading-snug tracking-[0.01em] text-[#0284C7] text-water-interactive cursor-default">
            Video Proses Pembuatan &amp; Pemasangan
          </p>
          <h2 className="water-title-flow mt-1 text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl cursor-default">
            Dari Bahan Baku Hingga Kolam Siap Tebar Benih
          </h2>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Tahap proses sebelumnya"
            className="btn-water inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#96C3F0] bg-white text-[#094382] hover:border-[#0284C7] hover:bg-[#EBF6FF] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Jeda video proses' : 'Putar video proses'}
            className="btn-water inline-flex h-9 items-center gap-1.5 rounded-full border border-[#96C3F0] bg-white px-4 font-display text-xs font-semibold text-[#094382] hover:border-[#0284C7] hover:bg-[#EBF6FF] cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Jeda Video</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Putar Video</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Tahap proses berikutnya"
            className="btn-water inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#96C3F0] bg-white text-[#094382] hover:border-[#0284C7] hover:bg-[#EBF6FF] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Kiri: Layar Video Proses Tanpa Tulisan di Dalam Foto */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-[#BAE6FD] bg-[#041D3D] text-white shadow-lg shadow-[#094382]/12 lg:col-span-7">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#062A56]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                referrerPolicy="no-referrer"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0.35, scale: 1.07, x: activeIndex % 2 === 0 ? -8 : 8 }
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

          {/* Keterangan Bahan & Langkah Kerja di Bawah Foto */}
          <div className="flex flex-1 flex-col justify-between bg-gradient-to-br from-[#041D3D] via-[#063168] to-[#0B519F] p-5 sm:p-6">
            <div>
              <div className="flex gap-1.5">
                {PROCESS_STEPS.map((step, idx) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Langkah ${step.stepNumber}: ${step.title}`}
                    className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20 cursor-pointer"
                  >
                    <div
                      className={`h-full rounded-full bg-[#38BDF8] transition-all ${
                        idx < activeIndex
                          ? 'w-full'
                          : idx === activeIndex
                            ? isPlaying && !shouldReduceMotion
                              ? 'w-full duration-[4800ms] ease-linear'
                              : 'w-2/3'
                            : 'w-0 duration-150'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-[#7DD3FC]">
                  <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tahap {current.stepNumber} dari 0{PROCESS_STEPS.length}</span>
                </span>
                <span className="font-sans text-xs text-sky-200/90">
                  {current.materialUsed}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                    {current.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-sky-100/90 sm:text-sm">
                    {current.summary}
                  </p>
                  <div className="mt-3 flex items-start gap-2 rounded-xl bg-white/10 px-3.5 py-2.5 text-xs text-sky-100">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                    <span>{current.techniqueNote}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Kanan: Daftar 5 Tahapan Proses (Klik untuk langsung putar tahap tersebut) */}
        <div className="flex flex-col justify-between gap-2.5 lg:col-span-5">
          {PROCESS_STEPS.map((step, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-1 items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                  active
                    ? 'border-[#0284C7] bg-gradient-to-br from-white via-[#F2FAFF] to-[#E2F2FF] shadow-md shadow-[#0284C7]/12'
                    : 'border-[#CBE3FA] bg-white/95 hover:border-[#38BDF8] hover:bg-[#F7FBFF]'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-xs font-bold tabular-nums transition-colors ${
                    active
                      ? 'bg-gradient-to-br from-[#094382] to-[#0284C7] text-white'
                      : 'bg-[#E6F3FF] text-[#094382] group-hover:bg-[#BAE6FD]'
                  }`}
                >
                  {step.stepNumber}
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className={`font-display text-sm font-bold leading-snug ${
                      active ? 'text-[#0284C7]' : 'text-[#062A56]'
                    }`}
                  >
                    {step.title}
                  </div>
                  <div className="mt-0.5 font-sans text-xs text-slate-600 line-clamp-2">
                    {step.materialUsed}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
