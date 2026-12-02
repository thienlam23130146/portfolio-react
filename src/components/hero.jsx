import { useState } from 'react';
import avataThienLam from '../images/thienlam.png';

export default function Hero({
  totalProjects = 0,
  avatarSrc = avataThienLam,
  avatarAlt = 'Thiên Lam avata',
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-labelledby="hero-heading"
      className="rounded-2xl border border-slate-200/80 bg-slate-50/70 px-6 py-8 text-left shadow-xs dark:border-slate-800 dark:bg-slate-900/50 sm:px-8"
    >
      <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
        {/* Cột trái: Giới thiệu bản thân */}
        <div className="flex-1">
          <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
            Kỹ sư vật lý
          </p>

          <h2
            id="hero-heading"
            className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Nguyễn Thị Thiên Lam
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            <p>Sinh viên ngành Vật lý - Vật lý kỹ thuật</p>
            <p>Đam mê kỹ thuật, xây dựng web và nghệ thuật. Luôn tìm tòi và học hỏi các công nghệ mới mỗi ngày. Kỹ thuật mang nét đẹp nghệ thuật và nghệ thuật cũng ẩn chưa kỹ thuật!!!</p>
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              Xem dự án
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-amber-500/60 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
            >
              Liên hệ mình
            </a>
          </div>
        </div>

        {/* Cột phải: Avatar */}
        <div className="shrink-0">
          <div className="relative h-60 w-60 overflow-hidden">
            {!imgError ? (
              <img
                src={avatarSrc}
                alt={avatarAlt}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-amber-500/10 text-2xl font-bold text-amber-600 dark:text-amber-400">
                TL
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}