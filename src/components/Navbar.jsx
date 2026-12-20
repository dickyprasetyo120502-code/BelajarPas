import { GraduationCap, Home } from 'lucide-react';

export default function Navbar({ step, currentIndex, totalQuestions, onGoHome, onStartQuiz }) {
  return (
    <header className="sticky top-0 z-30 border-b border-purple-100/80 bg-[#F7F6FC]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5B3FE6] text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-zinc-900">
            Belajar<span className="text-[#5B3FE6]">Pas</span>
          </span>
        </button>

        {step === 'landing' && (
          <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex">
            <a href="#beranda" className="transition-colors hover:text-[#5B3FE6]">
              Beranda
            </a>
            <a href="#tentang-kuis" className="transition-colors hover:text-[#5B3FE6]">
              Tentang Kuis
            </a>
            <a href="#cara-kerja" className="transition-colors hover:text-[#5B3FE6]">
              Cara Kerja
            </a>
          </nav>
        )}

        {step === 'landing' && (
          <button
            type="button"
            onClick={onStartQuiz}
            className="rounded-full bg-[#5B3FE6] px-5 py-2 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#4C32CC] active:scale-[0.98]"
          >
            Mulai Kuis →
          </button>
        )}

        {step === 'quiz' && (
          <span className="rounded-full bg-purple-100/80 px-3.5 py-1 text-xs font-semibold text-[#5B3FE6]">
            {currentIndex + 1} dari {totalQuestions}
          </span>
        )}

        {(step === 'ready' || step === 'form' || step === 'result') && (
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Kembali ke Beranda"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-100 bg-white text-zinc-700 transition-colors hover:bg-purple-50 hover:text-[#5B3FE6]"
          >
            <Home className="h-4.5 w-4.5" />
          </button>
        )}
      </div>
    </header>
  );
}
