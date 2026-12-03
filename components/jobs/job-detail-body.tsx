import Link from "next/link"
import { CheckCircle2, Globe } from "lucide-react"

import { JobIcon } from "@/components/jobs/job-icon"
import {
    formatDeadline,
    formatSalaryRange,
    getLocationLabel,
    toBulletList,
} from "@/lib/jobs/format"
import type { JobListItem } from "@/lib/types/jobs"

const focusRing =
    "focus-visible:ring-2 focus-visible:ring-[#5c53fe]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#010103] focus-visible:outline-none"

function Section({
    title,
    children,
    className = "",
}: {
    title: string
    children: React.ReactNode
    className?: string
}) {
    return (
        <section className={`border-t border-white/5 p-4 first:border-t-0 sm:p-5 ${className}`}>
            <h2 className="text-sm font-semibold text-white">{title}</h2>
            <div className="mt-3">{children}</div>
        </section>
    )
}

function BulletList({ items, empty }: { items: string[]; empty: string }) {
    if (items.length === 0) {
        return <p className="text-sm text-neutral-500">{empty}</p>
    }

    return (
        <ul className="space-y-2.5">
            {items.map((item) => (
                <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-relaxed text-neutral-400"
                >
                    <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#5c53fe]"
                    />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    )
}

function buildDescription(job: JobListItem) {
    if (job.description) return job.description

    const company = job.companyName || "This company"
    const location = getLocationLabel(job)

    return `${company} is looking for a ${job.title} to join their ${job.category} team. This ${job.jobType.toLowerCase()} role is based in ${location} and offers ${formatSalaryRange(job)}. Applications close on ${formatDeadline(job.deadline)}.`
}

function InfoRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-start justify-between gap-3 border-b border-white/5 py-2.5 last:border-b-0">
            <dt className="shrink-0 text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                {label}
            </dt>
            <dd className="text-right text-xs text-neutral-300">{value}</dd>
        </div>
    )
}

function CompanyOverview({ job }: { job: JobListItem }) {
    const website = job.companyWebsite
        ? /^https?:\/\//i.test(job.companyWebsite)
            ? job.companyWebsite
            : `https://${job.companyWebsite}`
        : null

    return (
        <aside className="rounded-xl border border-white/10 bg-[#0b0b0d] p-4">
            <h2 className="text-sm font-semibold text-white">Company Overview</h2>

            <div className="mt-4 flex h-36 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[radial-gradient(circle_at_50%_15%,rgba(92,83,254,0.28),rgba(11,11,13,0.9))]">
                <JobIcon
                    category={job.category}
                    className="size-16 rounded-2xl [&_svg]:size-7"
                />
            </div>

            <dl className="mt-3">
                <InfoRow label="Company" value={job.companyName || "Not specified"} />
                <InfoRow label="Industry" value={job.category || "Not specified"} />
                <InfoRow label="Location" value={getLocationLabel(job)} />
                {job.companySize && (
                    <InfoRow label="Size" value={job.companySize} />
                )}
            </dl>

            {job.companyOverview && (
                <p className="mt-3 text-xs leading-relaxed text-neutral-400">
                    {job.companyOverview}
                </p>
            )}

            {website ? (
                <a
                    href={website}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] text-sm font-medium text-neutral-200 transition-colors hover:border-white/20 hover:bg-white/[0.06] ${focusRing}`}
                >
                    <Globe className="size-4" aria-hidden="true" />
                    Visit Website
                </a>
            ) : (
                <Link
                    href={`/browse-jobs?search=${encodeURIComponent(job.companyName)}`}
                    className={`mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-sm font-medium text-neutral-200 transition-colors hover:border-white/20 hover:bg-white/[0.06] ${focusRing}`}
                >
                    View all jobs
                </Link>
            )}
        </aside>
    )
}

export function JobDetailBody({ job }: { job: JobListItem }) {
    const responsibilities = toBulletList(job.responsibilities)
    const requirements = toBulletList(job.qualifications)
    const benefits = job.benefits ?? []

    return (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
            <div className="rounded-xl border border-white/10 bg-[#0b0b0d]">
                <Section title="Job Description">
                    <p className="text-sm leading-relaxed text-neutral-400">
                        {buildDescription(job)}
                    </p>
                </Section>

                <Section title="Responsibilities">
                    <BulletList
                        items={responsibilities}
                        empty="No responsibilities listed for this role."
                    />
                </Section>

                <Section title="Requirements">
                    <BulletList
                        items={requirements}
                        empty="No requirements listed for this role."
                    />
                </Section>

                {benefits.length > 0 && (
                    <Section title="Benefits">
                        <ul className="grid gap-3 sm:grid-cols-2">
                            {benefits.map((benefit) => (
                                <li
                                    key={benefit}
                                    className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#101010] px-3 py-2.5 text-sm text-neutral-300"
                                >
                                    <CheckCircle2
                                        className="size-4 shrink-0 text-neutral-500"
                                        aria-hidden="true"
                                    />
                                    {benefit}
                                </li>
                            ))}
                        </ul>
                    </Section>
                )}
            </div>

            <CompanyOverview job={job} />
        </div>
    )
}
