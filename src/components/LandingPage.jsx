import { ArrowRight, CheckCircle2, Eye, Hand, Headphones, Sparkles } from 'lucide-react';

const STYLE_CARDS = [
  {
    title: 'Visual',
    description:
      'Lebih cepat memahami materi lewat gambar, diagram, peta konsep, warna, dan tata letak catatan yang rapi.',
    icon: Eye,
    iconBg: 'bg-indigo-50 text-indigo-600',
    border: 'border-indigo-100',
  },
  {
    title: 'Auditori',
    description:
      'Menyerap informasi lebih optimal melalui penjelasan lisan, diskusi kelompok, rekaman suara, dan tanya jawab.',
    icon: Headphones,
    iconBg: 'bg-teal-50 text-teal-600',
    border: 'border-teal-100',
  },
  {
    title: 'Kinestetik',
    description:
      'Belajar paling efektif saat langsung mencoba praktik, mengerjakan latihan soal, atau terlibat dalam aktivitas aktif.',
    icon: Hand,
    iconBg: 'bg-amber-50 text-amber-600',
    border: 'border-amber-100',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Jawab 8 Pertanyaan',
    description: 'Pilih jawaban yang paling menggambarkan kebiasaan belajarmu di sekolah atau kampus.',
  },
  {
    step: '02',
    title: 'Isi Nama & Email',
    description: 'Masukkan data singkat untuk mempersonalisasi halaman hasil kuis milikmu.',
  },
  {
    step: '03',
    title: 'Dapatkan Tips Belajar',
    description: 'Lihat kecenderungan gaya belajarmu lengkap dengan kelebihan dan strategi belajar yang sesuai.',
  },
];

export default function LandingPage({ onStartQuiz }) {
  return (
    <div className="animate-fade-slide">
      <section className="mx-auto max-w-5xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            <span>Untuk Siswa SMA &amp; Mahasiswa</span>
          </div>

          <h1 className="font-serif text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl">
            Kenali Gaya Belajarmu,{' '}
            <span className="text-indigo-600 italic">Belajar Jadi Lebih Pas</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Setiap orang punya cara paling nyaman untuk menyerap materi. Ikuti kuis singkat 8
            pertanyaan ini untuk mengetahui apakah kamu cenderung Visual, Auditori, atau Kinestetik—dan
            dapatkan tips belajar yang sesuai dengan kebiasaanmu.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-zinc-800 active:scale-[0.99] sm:w-auto"
            >
              <span>Mulai Kuis</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-teal-600" />
              Hanya 2 menit
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-teal-600" />
              Tanpa login atau akun
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-teal-600" />
              Langsung lihat hasil
            </span>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Tiga Kecenderungan Gaya Belajar
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Mengenali kecenderungan belajarmu membantumu memilih metode mencatat, mengulang materi,
              dan mempersiapkan ujian dengan lebih efisien.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {STYLE_CARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl border ${item.border} bg-[#FAF9F6] p-6 transition-shadow hover:shadow-sm`}
                >
                  <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Cara Kerja Kuis
          </h2>
          <p className="mt-2 text-sm text-zinc-600 sm:text-base">
            Tiga langkah sederhana untuk menemukan strategi belajarmu.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-zinc-200/80 bg-white p-6"
            >
              <span className="font-serif text-2xl font-semibold text-indigo-600">{item.step}</span>
              <h3 className="mt-3 text-base font-bold text-zinc-900">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-[0.99]"
          >
            <span>Mulai Kuis Sekarang</span>
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </section>

      <footer className="border-t border-zinc-200/80 bg-white py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <p className="font-medium text-zinc-700">BelajarPas – Kuis Gaya Belajar</p>
          <p>Dirancang untuk membantu siswa SMA dan mahasiswa belajar lebih efektif.</p>
        </div>
      </footer>
    </div>
  );
}
