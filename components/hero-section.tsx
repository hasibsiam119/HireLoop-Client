import Image from "next/image"
import Link from "next/link"
import {
  Briefcase,
  ChartColumn,
  LocateFixed,
  Search,
  Star,
  UserSearch,
} from "lucide-react"

import globe from "@/app/assets/images/globe-hero.png"
import { cn } from "@/lib/utils"

const stats = [
  { icon: Briefcase, value: "50K", label: "Active Jobs" },
  { icon: ChartColumn, value: "12K", label: "Companies" },
  { icon: UserSearch, value: "2M", label: "Job Seekers" },
  { icon: Star, value: "97%", label: "Satisfaction Rate" },
]

const trendingPositions = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
]

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#5c53fe]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#010103]"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#010103] pb-16 sm:pb-20 lg:pb-24">
      {/* Soft glow at the top of the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.07),rgba(255,255,255,0)_380px)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center pt-20 text-center sm:pt-32 lg:pt-44">
          <div className="flex items-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-gradient-to-r from-transparent to-white/20 sm:block lg:w-16"
            />
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#0b0b0d]/90 py-2.5 pr-5 pl-2.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full bg-white/[0.06] text-base leading-none"
              >
                💼
              </span>
              <span className="text-xl font-semibold tracking-tight text-white">
                50,000+
              </span>
              <span className="text-[10px] font-medium tracking-[0.2em] text-neutral-400 uppercase sm:text-[11px]">
                New jobs this month
              </span>
            </div>
            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-gradient-to-l from-transparent to-white/20 sm:block lg:w-16"
            />
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
            Find Your Dream Job Today
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-neutral-400 sm:text-lg">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </p>

          <form
            role="search"
            action="/jobs"
            className="mt-9 w-full max-w-[780px] sm:mt-10"
          >
            <div className="flex flex-col rounded-2xl border border-white/10 bg-[#101010] p-1.5 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)] transition-colors focus-within:border-white/20 focus-within:ring-1 focus-within:ring-white/10 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-3 px-3 sm:px-4">
                <Search
                  className="size-5 shrink-0 text-neutral-500"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  name="q"
                  placeholder="Job title, skill or company"
                  aria-label="Job title, skill or company"
                  className="h-12 w-full min-w-0 bg-transparent text-sm text-white placeholder:text-neutral-400 focus:outline-none"
                />
              </div>

              <span
                aria-hidden="true"
                className="mx-4 h-px bg-white/10 sm:mx-0 sm:h-7 sm:w-px"
              />

              <div className="flex flex-1 items-center gap-3 px-3 sm:px-4">
                <LocateFixed
                  className="size-5 shrink-0 text-neutral-500"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  name="location"
                  placeholder="Location or Remote"
                  aria-label="Location or Remote"
                  className="h-12 w-full min-w-0 bg-transparent text-sm text-white placeholder:text-neutral-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className={cn(
                  "mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#5c53fe] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6d66ff] sm:mt-0 sm:size-12 sm:shrink-0 sm:px-0",
                  focusRing,
                )}
              >
                <Search className="size-5" aria-hidden="true" />
                <span className="sm:hidden">Search Jobs</span>
              </button>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <span className="text-[13px] text-neutral-500">
              Trending Position
            </span>
            {trendingPositions.map((position) => (
              <Link
                key={position}
                href={`/jobs?q=${encodeURIComponent(position)}`}
                className={cn(
                  "rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-neutral-300 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white",
                  focusRing,
                )}
              >
                {position}
              </Link>
            ))}
          </div>
        </div>

        {/* Globe */}
        <div className="relative z-0 mt-12 h-[340px] sm:mt-14 sm:h-[420px] lg:h-[500px]">
          <Image
            src={globe}
            alt=""
            aria-hidden="true"
            loading="eager"
            sizes="(min-width: 1536px) 1500px, (min-width: 1024px) 92vw, (min-width: 640px) 1100px, 800px"
            className="pointer-events-none absolute top-[120px] left-1/2 w-[800px] max-w-none -translate-x-1/2 -translate-y-[16.2%] select-none sm:top-[160px] sm:w-[1100px] lg:top-[210px] lg:w-[min(92vw,1500px)]"
          />

          <p className="absolute inset-x-0 bottom-10 z-10 mx-auto max-w-2xl px-4 text-center text-xl font-medium text-balance text-neutral-200 sm:bottom-12 sm:text-2xl lg:bottom-16 lg:text-[32px] lg:leading-[1.4]">
            Assisting over 15,000 job seekers find their dream positions.
          </p>
        </div>

        {/* Stats */}
        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex min-h-[160px] flex-col justify-between rounded-2xl border border-white/[0.12] bg-gradient-to-b from-[#010102] to-[#1a1a1b] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:min-h-[200px] lg:min-h-[240px]"
            >
              <Icon
                className="size-5 text-neutral-300"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="text-4xl font-medium tracking-tight text-white sm:text-5xl">
                  {value}
                </p>
                <p className="mt-2 text-[13px] text-neutral-400">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
