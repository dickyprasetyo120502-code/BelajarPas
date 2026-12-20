import { BookOpen } from 'lucide-react';

export default function Navbar({ onGoHome, showHomeAction }) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-white transition-transform duration-200 group-hover:scale-105">
            <BookOpen className="h-4.5 w-4.5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-zinc-900">
            Belajar<span className="text-indigo-600">Pas</span>
          </span>
        </button>

        {showHomeAction && (
          <button
            type="button"
            onClick={onGoHome}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            Beranda
          </button>
        )}
      </div>
    </header>
  );
}
