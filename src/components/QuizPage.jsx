import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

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
    <section className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-14">
      <div className="mb-8">
        <div className="mb-2.5 flex items-center justify-between text-xs font-semibold tracking-wide text-zinc-500 uppercase">
          <span>
            Pertanyaan {currentIndex + 1} dari {totalQuestions}
          </span>
          <span>{progressPercent}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div
        key={currentQuestion.id}
        className="animate-fade-slide rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-xs sm:p-8"
      >
        <h2 className="text-lg font-bold leading-snug text-zinc-900 sm:text-xl">
          {currentQuestion.question}
        </h2>

        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedStyle === option.style;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectAnswer(currentQuestion.id, option.style)}
                className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                    : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50/70'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-zinc-300 bg-white'
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
                <span
                  className={`text-sm leading-relaxed sm:text-base ${
                    isSelected ? 'font-medium text-zinc-900' : 'text-zinc-700'
                  }`}
                >
                  {option.text}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-zinc-100 pt-6">
          <button
            type="button"
            onClick={onBack}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!selectedStyle}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            <span>{isLastQuestion ? 'Selesai' : 'Lanjut'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
