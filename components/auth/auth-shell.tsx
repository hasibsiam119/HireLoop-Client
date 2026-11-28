import Image from "next/image"


import globe from "@/app/assets/images/globe-hero.png"

const communityStats = [
  "50K+ active jobs",
  "12K companies",
  "97% satisfaction",
]

type AuthShellProps = {
  badge: string
  title: string
  description: string
  children: React.ReactNode
}

export function AuthShell({
  badge,
  title,
  description,
  children,
}: AuthShellProps) {
  return (
    <section className="relative overflow-hidden bg-[#010103]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06),rgba(255,255,255,0)_420px)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
        <div className="mx-auto w-full max-w-md self-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-neutral-400 uppercase">
              
              {badge}
            </span>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              {description}
            </p>
          </div>

          <div className="mt-8">{children}</div>
        </div>

        <aside className="relative hidden min-h-[600px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0d0d12] to-[#050507] lg:block">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(92,83,254,0.22),transparent_65%)]"
          />

          <div className="relative z-10 p-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-neutral-300 uppercase">
             
              Hireloop community
            </span>
            <h2 className="mt-6 max-w-sm text-3xl font-semibold tracking-tight text-balance text-white">
              Your next role is already looking for you.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
              Build a profile in three minutes. The matches start arriving
              tomorrow morning.
            </p>
          </div>

          <Image
            src={globe}
            alt=""
            aria-hidden="true"
            loading="lazy"
            sizes="(min-width: 1024px) 900px, 0px"
            className="pointer-events-none absolute -bottom-52 left-1/2 w-[900px] max-w-none -translate-x-1/2 select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050507] via-[#050507]/70 to-transparent"
          />

          <div className="absolute inset-x-8 bottom-8 z-10 flex flex-wrap items-center gap-2">
            {communityStats.map((stat) => (
              <span
                key={stat}
                className="rounded-full border border-white/10 bg-[#0b0b0d]/80 px-3 py-1.5 text-xs text-neutral-300 backdrop-blur-sm"
              >
                {stat}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}
