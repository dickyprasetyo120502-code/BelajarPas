import { useState } from 'react';
import { ArrowRight, Mail, User } from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function UserFormPage({ initialData, onSubmit, onBackToQuiz }) {
  const [name, setName] = useState(initialData?.name || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [errors, setErrors] = useState({});
  const [imgError, setImgError] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.name = 'Nama wajib diisi.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Email wajib diisi.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Format email belum sesuai (contoh: nama@email.com).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ name: name.trim(), email: email.trim() });
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-lg flex-col items-center justify-center px-4 py-10 sm:px-6">
      <div className="animate-fade-slide w-full rounded-3xl border border-purple-100 bg-white p-7 text-center shadow-sm sm:p-9">
        {!imgError ? (
          <img
            src="/images/form-envelope.png"
            alt="Ilustrasi amplop"
            onError={() => setImgError(true)}
            className="mx-auto mb-5 h-24 w-24 object-contain"
          />
        ) : (
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0EDFF] text-[#5B3FE6]">
            <Mail className="h-8 w-8" />
          </div>
        )}

        <h2 className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl">
          Sebelum melihat hasil, isi data berikut dulu, ya!
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-zinc-500 sm:text-sm">
          Nama dan email ini hanya untuk keperluan melihat hasil kuis dan tidak akan disimpan.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4 text-left">
          <div>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-zinc-400" />
              <input
                id="user-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                }}
                placeholder="Nama Lengkap"
                className={`w-full rounded-xl border bg-[#FAF9FE] py-3 pr-4 pl-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.name
                    ? 'border-red-400 focus:ring-red-200'
                    : 'border-purple-100 focus:border-[#5B3FE6] focus:ring-purple-100'
                }`}
              />
            </div>
            {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
          </div>

          <div>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-zinc-400" />
              <input
                id="user-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
                placeholder="Email Aktif"
                className={`w-full rounded-xl border bg-[#FAF9FE] py-3 pr-4 pl-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.email
                    ? 'border-red-400 focus:ring-red-200'
                    : 'border-purple-100 focus:border-[#5B3FE6] focus:ring-purple-100'
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5B3FE6] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition-all hover:bg-[#4C32CC] active:scale-[0.99]"
          >
            <span>Lihat Hasilku</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={onBackToQuiz}
              className="text-xs font-semibold text-zinc-500 transition-colors hover:text-[#5B3FE6]"
            >
              Kembali ke Pertanyaan Terakhir
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
