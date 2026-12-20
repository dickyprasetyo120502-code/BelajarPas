import { useState } from 'react';
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Eye,
  Headphones,
  Home,
  Info,
  Lightbulb,
  RotateCcw,
  Star,
} from 'lucide-react';
import { LEARNING_STYLES } from '../data/quizData';

const STYLE_ICONS = {
  visual: Eye,
  auditori: Headphones,
  kinestetik: Activity,
};

export default function ResultPage({ user, result, onRetake, onGoHome }) {
  const [imgError, setImgError] = useState(false);
  const styleInfo = LEARNING_STYLES[result.primaryStyle];
  const StyleIcon = STYLE_ICONS[result.primaryStyle] || Eye;

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="animate-fade-slide space-y-6">
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid items-center gap-6 sm:grid-cols-12">
            <div className="flex justify-center sm:col-span-4">
              {!imgError ? (
                <img
                  src="/images/result-books.png"
                  alt="Ilustrasi buku dan kacamata"
                  onError={() => setImgError(true)}
                  className="h-40 w-40 object-contain"
                />
              ) : (
                <div className="flex h-36 w-36 items-center justify-center rounded-3xl bg-[#F0EDFF] text-[#5B3FE6]">
                  <BookOpen className="h-16 w-16" />
                </div>
              )}
            </div>

            <div className="text-left sm:col-span-8">
              <h1 className="text-2xl font-extrabold text-zinc-900 sm:text-3xl">
                Halo, {user.name}!
              </h1>
              <p className="mt-1 text-sm font-medium text-zinc-600">
                Hasil Gaya Belajarmu adalah:
              </p>

              <div className="mt-3 inline-flex items-center gap-3 rounded-full bg-[#F0EDFF] px-6 py-2.5">
                <StyleIcon className="h-6 w-6 text-[#5B3FE6]" />
                <span className="text-xl font-extrabold text-[#5B3FE6]">{styleInfo.name}</span>
              </div>

              <p className="mt-4 text-sm font-semibold text-pretty text-zinc-800 sm:text-base">
                {styleInfo.tagline}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-pretty text-zinc-600">
                {styleInfo.description}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-100 bg-[#F2FBF5] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              <h2 className="text-base font-bold text-zinc-900">Kelebihanmu</h2>
            </div>
            <ul className="space-y-2.5">
              {styleInfo.strengths.map((strength, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-[#FFF8F1] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              <h2 className="text-base font-bold text-zinc-900">Tips Belajar</h2>
            </div>
            <ul className="space-y-2.5">
              {styleInfo.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5B3FE6] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#4C32CC] sm:w-auto"
          >
            <span>Ulangi Kuis</span>
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-purple-200 bg-white px-7 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-purple-50 sm:w-auto"
          >
            <span>Kembali ke Beranda</span>
            <Home className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 text-center text-xs text-zinc-500">
          <Info className="h-3.5 w-3.5 shrink-0 text-[#5B3FE6]" />
          <p>Hasil ini hanya gambaran kecenderungan belajar, bukan penilaian ilmiah.</p>
        </div>
      </div>
    </section>
  );
}
