import { CheckCircle2, Info, Lightbulb, RotateCcw, Sparkles } from 'lucide-react';
import { LEARNING_STYLES } from '../data/quizData';

const STYLE_ORDER = ['visual', 'auditori', 'kinestetik'];

export default function ResultPage({ user, result, onRetake }) {
  const styleInfo = LEARNING_STYLES[result.primaryStyle];

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-14">
      <div className="animate-fade-slide space-y-6">
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-zinc-500">
              Hai, <span className="font-semibold text-zinc-900">{user.name}</span>
            </p>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${styleInfo.badgeClass}`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Kecenderungan Utama
            </span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Gaya Belajarmu: <span className={styleInfo.accentText}>{styleInfo.name}</span>
          </h1>
          <p className="mt-2 text-base font-medium text-zinc-700">{styleInfo.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {styleInfo.description}
          </p>

          <div className="mt-7 rounded-xl border border-zinc-100 bg-[#FAF9F6] p-4 sm:p-5">
            <h2 className="text-xs font-bold tracking-wider text-zinc-500 uppercase">
              Distribusi Jawabanmu
            </h2>
            <div className="mt-3 space-y-3">
              {STYLE_ORDER.map((key) => {
                const item = LEARNING_STYLES[key];
                const score = result.scores[key] || 0;
                const percent = result.total > 0 ? Math.round((score / result.total) * 100) : 0;
                return (
                  <div key={key}>
                    <div className="mb-1 flex items-center justify-between text-xs font-semibold">
                      <span className="text-zinc-800">{item.name}</span>
                      <span className="text-zinc-500">
                        {score} dari {result.total} ({percent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200">
                      <div
                        className={`h-full rounded-full ${item.accentBg} transition-all duration-500`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${styleInfo.accentSoft}`}>
                <CheckCircle2 className={`h-5 w-5 ${styleInfo.accentText}`} />
              </span>
              <h2 className="text-lg font-bold text-zinc-900">Kelebihanmu</h2>
            </div>
            <ul className="space-y-3">
              {styleInfo.strengths.map((strength, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${styleInfo.accentBg}`} />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${styleInfo.accentSoft}`}>
                <Lightbulb className={`h-5 w-5 ${styleInfo.accentText}`} />
              </span>
              <h2 className="text-lg font-bold text-zinc-900">Tips Belajar yang Sesuai</h2>
            </div>
            <ul className="space-y-3">
              {styleInfo.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${styleInfo.accentBg}`} />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-xs leading-relaxed text-zinc-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
          <p>
            Hasil ini hanya merupakan gambaran kecenderungan gaya belajar berdasarkan jawabanmu, bukan
            diagnosis atau penilaian ilmiah. Kamu tetap bisa menggabungkan berbagai metode belajar
            sesuai kebutuhan materi.
          </p>
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-800 active:scale-[0.99]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Ulangi Kuis</span>
          </button>
        </div>
      </div>
    </section>
  );
}
