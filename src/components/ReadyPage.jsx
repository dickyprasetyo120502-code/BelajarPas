import { useState } from 'react';
import { ArrowRight, ClipboardCheck, Clock } from 'lucide-react';

export default function ReadyPage({ onStartNow, onGoHome }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
      <div className="animate-fade-slide w-full rounded-3xl border border-purple-100 bg-white p-8 shadow-sm sm:p-10">
        {!imgError ? (
          <img
            src="/images/ready-clipboard.png"
            alt="Ilustrasi siap mulai kuis"
            onError={() => setImgError(true)}
            className="mx-auto mb-6 h-32 w-32 object-contain"
          />
        ) : (
          <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#F0EDFF] text-[#5B3FE6]">
            <ClipboardCheck className="h-12 w-12" />
            <span className="absolute -right-2 -bottom-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-amber-100 text-amber-600 shadow-xs">
              <Clock className="h-4.5 w-4.5" />
            </span>
          </div>
        )}

        <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
          Siap untuk mulai kuis?
        </h1>
        <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-zinc-600">
          Kuis ini terdiri dari 8 pertanyaan untuk mengetahui gaya belajarmu.
        </p>

        <div className="mx-auto mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-purple-100 bg-[#F7F6FC] px-5 py-3 text-sm font-medium text-zinc-700">
          <Clock className="h-4.5 w-4.5 text-[#5B3FE6]" />
          <span>
            Estimasi waktu penglogoerjaan <strong className="text-zinc-900">± 5–7 menit</strong>
          </span>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onStartNow}
            className="inline-flex w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-full bg-[#5B3FE6] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4C32CC] hover:shadow-lg hover:shadow-purple-500/25 active:translate-y-0 active:scale-[0.98]"
          >
            <span>Mulai Sekarang</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="mt-1 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:bg-purple-50 hover:text-[#5B3FE6]"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </section>
  );
}
