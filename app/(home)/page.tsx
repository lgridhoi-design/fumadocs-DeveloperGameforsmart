import Link from 'next/link';
import {
  FolderTree,
  Database,
  Server,
  Layers,
  Images,
  LayoutDashboard,
  Globe,
  LogIn,
  ArrowRight,
  ArrowUpRight,
  Zap,
  Code2,
  Gamepad2,
} from 'lucide-react';
import { MemoryCards } from '@/components/memory-cards';
import { memoryGameRepoLabel, memoryGameRepoUrl } from '@/lib/shared';

const startHereCards = [
  {
    title: 'Setup Proyek',
    description:
      'Instalasi Next.js 14, Tailwind v4, Supabase, sampai peta lengkap struktur folder.',
    href: '/docs/setup',
    icon: FolderTree,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-950/40 border-indigo-500/20',
  },
  {
    title: 'Database Schema',
    description:
      'Satu project Supabase — tabel sessions, participants, quizzes, plus realtime & RLS.',
    href: '/docs/database',
    icon: Database,
    color: 'text-blue-400',
    bgColor: 'bg-blue-950/40 border-blue-500/20',
  },
  {
    title: 'Deploy',
    description:
      'Rilis ke Vercel: import repo, pasang env produksi, dan verifikasi alur permainan.',
    href: '/docs/deploy',
    icon: Server,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-950/40 border-emerald-500/20',
  },
];

const moduleCards = [
  {
    title: 'Overview & Arsitektur',
    description:
      'Arsitektur platform kuis real-time, alur game dari lobby sampai leaderboard, dan pola sinkronisasi antar pemain.',
    href: '/docs',
    icon: Layers,
    cardBg: 'bg-[#18162c]/80 hover:bg-[#201c3c] border-purple-900/40 hover:border-purple-500/60',
    iconBg: 'bg-purple-950/80 border-purple-500/30 text-purple-400',
  },
  {
    title: 'Tampilan Aplikasi',
    description:
      'Galeri 15 layar aplikasi: login, beranda, pilih kuis, lobby, gameplay, sampai halaman hasil.',
    href: '/docs/tampilan',
    icon: Images,
    cardBg: 'bg-[#112425]/80 hover:bg-[#162f31] border-teal-900/40 hover:border-teal-500/60',
    iconBg: 'bg-teal-950/80 border-teal-500/30 text-teal-400',
  },
  {
    title: 'Frontend',
    description:
      'Peta rute per halaman plus kode verbatim seluruh file app/ dan komponennya, siap disalin.',
    href: '/docs/frontend',
    icon: LayoutDashboard,
    cardBg: 'bg-[#281a13]/80 hover:bg-[#352219] border-amber-900/40 hover:border-amber-500/60',
    iconBg: 'bg-amber-950/80 border-amber-500/30 text-amber-400',
  },
  {
    title: 'Backend & Realtime',
    description:
      'Tiga Route Handler untuk join room, heartbeat pemain, dan status countdown yang disinkronkan server.',
    href: '/docs/backend',
    icon: Globe,
    cardBg: 'bg-[#112030]/80 hover:bg-[#162a3f] border-cyan-900/40 hover:border-cyan-500/60',
    iconBg: 'bg-cyan-950/80 border-cyan-500/30 text-cyan-400',
  },
  {
    title: 'Login & Autentikasi',
    description:
      'Supabase Auth dengan Email/Username + Password, AuthContext, AuthGuard, cookie lintas subdomain (@supabase/ssr), dan register eksternal.',
    href: '/docs/login',
    icon: LogIn,
    cardBg: 'bg-[#272111]/80 hover:bg-[#342b16] border-yellow-900/40 hover:border-yellow-500/60',
    iconBg: 'bg-yellow-950/80 border-yellow-500/30 text-yellow-400',
  },
  {
    title: 'Struktur Folder',
    description:
      'Daftar file kunci di app/, lib/, hooks/, dan components/ sebagai acuan saat menyalin kode.',
    href: '/docs/setup/struktur-folder',
    icon: FolderTree,
    cardBg: 'bg-[#291423]/80 hover:bg-[#361a2e] border-pink-900/40 hover:border-pink-500/60',
    iconBg: 'bg-pink-950/80 border-pink-500/30 text-pink-400',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Header Section */}
      <section className="flex flex-col items-center text-center pt-4 pb-12 sm:pb-16">
        {/* Pill Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/30 px-3.5 py-1.5 text-xs font-medium text-emerald-400 backdrop-blur-md shadow-sm shadow-emerald-500/10">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          Build Guide - Memory Game
        </div>

        {/* Hero Title */}
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-fd-foreground sm:text-5xl lg:text-6xl leading-[1.15]">
          Bangun Platform Kuis{' '}
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">
            Real-Time
          </span>
        </h1>

        {/* Hero Description */}
        <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-fd-muted-foreground">
          Panduan teknis membangun Memory Game GameForSmart — kuis multiplayer real-time
          dengan mini game memory card. Dari setup Next.js, frontend, database,
          backend, autentikasi, sampai deployment.
        </p>

        {/* Role Selector — Developer atau User */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/user"
            className="inline-flex items-center gap-2.5 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition-all duration-200 hover:bg-violet-500 hover:scale-105 active:scale-95"
          >
            <Gamepad2 className="size-4" />
            User
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center gap-2.5 rounded-full border border-neutral-700/80 bg-neutral-800/70 px-5 py-2.5 text-sm font-semibold text-neutral-200 shadow-lg shadow-black/30 backdrop-blur-sm transition-all duration-200 hover:border-neutral-600 hover:bg-neutral-700/80 hover:scale-105 active:scale-95"
          >
            <Layers className="size-4 text-neutral-300" />
            Developer
          </Link>
          <a
            href={memoryGameRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka repositori GitHub ${memoryGameRepoLabel}`}
            title={memoryGameRepoLabel}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-700/80 bg-neutral-900/70 px-5 py-2.5 text-sm font-semibold text-neutral-200 shadow-lg shadow-black/30 backdrop-blur-sm transition-all duration-200 hover:border-violet-500/60 hover:bg-neutral-800/80 hover:text-white hover:scale-105 active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-4 fill-current text-neutral-300"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            GitHub
            <ArrowUpRight className="size-3.5 text-neutral-400" />
          </a>
        </div>

        {/* Memory Cards Interactive Visual Banner */}
        <div className="mt-12 w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900/50 p-4 backdrop-blur-md shadow-2xl">
          <MemoryCards />
        </div>
      </section>

      {/* Section 1: Mulai dari Sini */}
      <section className="mb-14">
        <div className="mb-5 flex items-center gap-2">
          <Zap className="size-4.5 text-purple-400" />
          <h2 className="text-lg font-bold tracking-tight text-fd-foreground sm:text-xl">
            Mulai dari Sini
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {startHereCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="group relative flex items-start gap-4 rounded-2xl border border-neutral-800/80 bg-neutral-900/40 p-5 transition-all hover:border-neutral-700 hover:bg-neutral-900/80"
              >
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${card.bgColor} transition-transform group-hover:scale-105`}
                >
                  <Icon className={`size-5 ${card.color}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold text-fd-foreground group-hover:text-purple-300 transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-fd-muted-foreground line-clamp-2">
                    {card.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Section 2: Modul Game */}
      <section className="pb-16">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="size-4.5 text-purple-400" />
            <h2 className="text-lg font-bold tracking-tight text-fd-foreground sm:text-xl">
              Modul Game
            </h2>
          </div>
          <Link
            href="/docs"
            className="group inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-fd-muted-foreground hover:text-purple-400 transition-colors"
          >
            Lihat Semua
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {moduleCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className={`group flex flex-col justify-between rounded-2xl border ${card.cardBg} p-5 transition-all hover:scale-[1.01] shadow-lg shadow-black/20`}
              >
                <div>
                  <div
                    className={`mb-4 flex size-10 items-center justify-center rounded-xl border ${card.iconBg} transition-transform group-hover:scale-110`}
                  >
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-purple-200 transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-400 line-clamp-3">
                    {card.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
