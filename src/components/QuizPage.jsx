import { Activity, ArrowLeft, ArrowRight, Check, Headphones, Image } from 'lucide-react';

const OPTION_STYLES = {
  visual: {
    icon: Image,
    bg: 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20',
    softBg: 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100',
  },
  auditori: {
    icon: Headphones,
    bg: 'bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/20',
    softBg: 'bg-teal-50 text-teal-600 ring-1 ring-teal-100',
  },
  kinestetik: {
    icon: Activity,
    bg: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/20',
    softBg: 'bg-amber-50 text-amber-600 ring-1 ring-amber-100',
  },
};

export default function QuizPage({
  questions,
  currentIndex,
  answers,
  onSelectAnswer,
  onBack,
  onNext,
}) {
  const currentQuestion = questions[currentIndex];
  const selectedStyle = answers[currentQuestion.id] || '';
  const totalQuestions = questions.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const isLastQuestion = currentIndex === totalQuestions - 1;

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto mb-8 max-w-2xl">
        <div className="h-2 w-full overflow-hidden rounded-full bg-purple-100">
          <div
            className="h-full rounded-full bg-[#5B3FE6] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div key={currentQuestion.id} className="animate-fade-slide text-center">
        <span className="inline-block rounded-full bg-[#F0EDFF] px-4 py-1 text-xs font-bold text-[#5B3FE6]">
          Pertanyaan {currentIndex + 1}
        </span>

        <h2 className="mx-auto mt-4 max-w-2xl text-xl font-extrabold leading-snug text-zinc-900 sm:text-2xl">
          {currentQuestion.question}
        </h2>

        <div className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedStyle === option.style;
            const styleCfg = OPTION_STYLES[option.style] || OPTION_STYLES.visual;
            const Icon = styleCfg.icon;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectAnswer(currentQuestion.id, option.style)}
                className={`relative flex cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition-all sm:flex-col sm:justify-center sm:p-6 sm:text-center ${
                  isSelected
                    ? 'border-[#5B3FE6] bg-white ring-2 ring-[#5B3FE6]/20 shadow-md'
                    : 'border-purple-100 bg-white hover:-translate-y-0.5 hover:border-purple-300 hover:shadow-sm'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#5B3FE6] text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                )}

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all sm:mb-2 sm:h-14 sm:w-14 ${
                    isSelected ? styleCfg.bg : styleCfg.softBg
                  }`}
                >
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>

                <span
                  className={`pr-6 text-sm leading-relaxed sm:pr-0 ${
                    isSelected ? 'font-semibold text-zinc-900' : 'font-medium text-zinc-700'
                  }`}
                >
                  {option.text}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!selectedStyle}
            className="inline-flex items-center gap-2 rounded-full bg-[#5B3FE6] px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#4C32CC] disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            <span>{isLastQuestion ? 'Selesai' : 'Lanjut'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
