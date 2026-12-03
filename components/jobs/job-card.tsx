import Link from "next/link"
import { Bookmark, Briefcase, Wallet } from "lucide-react"

import { JobIcon } from "@/components/jobs/job-icon"
import { formatSalary, getDaysLeft } from "@/lib/jobs/format"
import type { JobListItem } from "@/lib/types/jobs"

const tagClass =
    "inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-neutral-300"

export function JobCard({ job }: { job: JobListItem }) {
    const daysLeft = getDaysLeft(job.deadline)
    const isUrgent = daysLeft !== null && daysLeft >= 0 && daysLeft <= 7

    return (
        <article className="group flex gap-4 rounded-xl border border-white/10 bg-[#0b0b0d] p-4 transition-colors hover:border-white/20 sm:p-5">
            <Link
                href={`/browse-jobs/${job._id}`}
                aria-label={`View ${job.title} at ${job.companyName}`}
                className="flex min-w-0 flex-1 gap-4 rounded-lg focus-visible:ring-2 focus-visible:ring-[#5c53fe]/70 focus-visible:outline-none"
            >
                <JobIcon
                    category={job.category}
                    className="size-11 [&_svg]:size-5"
                />

                <div className="min-w-0 flex-1">
                    <div className="min-w-0 pr-10">
                        <h3 className="truncate text-[15px] font-semibold text-white transition-colors group-hover:text-[#a5a0ff]">
                            {job.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-neutral-500">
                            {job.companyName}
                            {job.location ? ` • ${job.location}` : ""}
                            {job.remote ? " (Remote)" : ""}
                        </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className={tagClass}>
                            <Wallet className="size-3" aria-hidden="true" />
                            {formatSalary(job)}
                        </span>
                        <span className={tagClass}>
                            <Briefcase className="size-3" aria-hidden="true" />
                            {job.jobType}
                        </span>
                        {job.remote && (
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                                <span className="size-1.5 rounded-full bg-emerald-400" />
                                Remote
                            </span>
                        )}
                        {isUrgent && (
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-400">
                                <span className="size-1.5 rounded-full bg-amber-400" />
                                Urgent
                            </span>
                        )}
                    </div>
                </div>
            </Link>

            <button
                type="button"
                aria-label={`Save ${job.title}`}
                className="relative z-10 size-fit shrink-0 self-start rounded-md p-1.5 text-neutral-500 transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-[#5c53fe]/70 focus-visible:outline-none"
            >
                <Bookmark className="size-4" />
            </button>
        </article>
    )
}
