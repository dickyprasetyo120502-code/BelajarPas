import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Eye,
  GraduationCap,
  Headphones,
  Lightbulb,
  Sparkles,
  User,
} from 'lucide-react';

const STYLE_CARDS = [
  {
    title: 'Visual',
    description: 'Belajar lebih mudah melalui gambar, diagram, dan visualisasi.',
    icon: Eye,
  },
  {
    title: 'Auditori',
    description: 'Lebih mudah paham dengan mendengar penjelasan.',
    icon: Headphones,
  },
  {
    title: 'Kinestetik',
    description: 'Belajar paling efektif dengan praktik langsung dan aktivitas.',
    icon: Activity,
  },
];

const STEPS = [
  {
    num: '1',
    title: 'Jawab 8 Pertanyaan',
    description: 'Pilih jawaban yang paling sesuai dengan kebiasaanmu.',
  },
  {
    num: '2',
    title: 'Isi Nama & Email',
    description: 'Masukkan data untuk melihat hasil kuis.',
  },
  {
    num: '3',
    title: 'Lihat Hasilnya',
    description: 'Temukan gaya belajar dan dapatkan tipsnya!',
  },
];

export default function LandingPage({ onStartQuiz }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="animate-fade-slide relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-purple-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -right-24 h-80 w-80 rounded-full bg-indigo-200/35 blur-3xl" />

      <section id="beranda" className="relative mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5B3FE6] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Kuis Gaya Belajar</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-zinc-900 sm:text-5xl">
              Kenali Cara Belajarmu,{' '}
              <span className="relative inline-block text-[#5B3FE6]">
                Temukan Potensimu.
                <span className="absolute right-0 -bottom-1 left-0 h-1.5 rounded-full bg-amber-300/80" />
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-zinc-600">
              Ikuti kuis gaya belajar dari BelajarPas dan temukan apakah kamu lebih cocok belajar
              secara visual, auditori, atau kinestetik!
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex items-center gap-2 rounded-full bg-[#5B3FE6] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition-all hover:bg-[#4C32CC] active:scale-[0.98]"
              >
                <span>Mulai Kuis</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                {['bg-indigo-200', 'bg-purple-200', 'bg-amber-200', 'bg-teal-200'].map((bg, i) => (
                  <span
                    key={i}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white ${bg} text-zinc-700`}
                  >
                    <User className="h-3.5 w-3.5" />
                  </span>
                ))}
              </div>
              <p className="text-xs font-medium text-zinc-600">
                Sudah <span className="font-bold text-zinc-900">100K+</span> pengguna mencoba!
              </p>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4">
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
              <div className="absolute inset-2 rounded-[44%_56%_62%_38%/48%_40%_60%_52%] bg-gradient-to-br from-[#DCD4FF] to-[#EFEAFF]" />
              {!imgError ? (
                <img
                  src="/images/hero-student.png"
                  alt="Siswa BelajarPas"
                  onError={() => setImgError(true)}
                  className="relative z-10 h-full w-full rounded-3xl object-contain object-bottom drop-shadow-md"
                />
              ) : (
                <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/90 text-[#5B3FE6] shadow-sm">
                    <GraduationCap className="h-10 w-10" />
                  </div>
                  <p className="mt-3 text-xs font-medium text-zinc-600">
                    Simpan foto di <code className="rounded bg-white/80 px-1.5 py-0.5">public/images/hero-student.png</code>
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-purple-100 bg-white/80 p-6 shadow-xs backdrop-blur-xs lg:col-span-3">
            <h2 className="text-base font-bold text-zinc-900">Cara Kerja Kuis</h2>
            <div className="mt-5 space-y-5">
              {STEPS.map((item, idx) => (
                <div key={item.num} className="relative flex items-start gap-3.5">
                  {idx < STEPS.length - 1 && (
                    <span className="absolute top-7 left-3.5 h-8 w-px bg-purple-200" />
                  )}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5B3FE6] text-xs font-bold text-white">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900">{item.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="tentang-kuis" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <h2 className="text-center text-xl font-bold text-zinc-900 sm:text-2xl">
          Tiga Gaya Belajar Utama
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {STYLE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-purple-100 bg-white p-6 text-center shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0EDFF] text-[#5B3FE6]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-zinc-900">{card.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="cara-kerja" className="mx-auto max-w-4xl px-4 pt-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-purple-100 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <Lightbulb className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-zinc-900">
                  Yuk, mulai sekarang dan kenali gaya belajarmu!
                </p>
                <p className="text-xs text-zinc-500">
                  Cukup 8 pertanyaan singkat untuk hasil yang langsung bisa dipraktikkan.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#5B3FE6] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#4C32CC] sm:w-auto"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-purple-100 bg-white/80 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#5B3FE6] text-white">
              <GraduationCap className="h-3.5 w-3.5" />
            </span>
            <span className="font-bold text-zinc-800">BelajarPas</span>
            <span className="text-zinc-300">|</span>
            <span>Belajar lebih efektif, raih masa depan lebih baik.</span>
          </div>
          <p>© {new Date().getFullYear()} BelajarPas</p>
        </div>
      </footer>
    </div>
  );
}
