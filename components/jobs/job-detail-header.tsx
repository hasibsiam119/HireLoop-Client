'use client'
import {
    BadgeCheck,
    Bookmark,
    Briefcase,
    CalendarDays,
    GraduationCap,
    MapPin,
    Wallet,
    type LucideIcon,
} from "lucide-react"

import { JobIcon } from "@/components/jobs/job-icon"
import {
    formatDeadline,
    formatSalaryRange,
    getLocationLabel,
} from "@/lib/jobs/format"
import type { JobListItem } from "@/lib/types/jobs"
import { Button } from "../ui/button"
import { useSession } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import {
    ApplyToAJob,
    getapplicationsCount,
    type NewApplication,
} from "@/lib/actions/applications"

const focusRing =
    "focus-visible:ring-2 focus-visible:ring-[#5c53fe]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#010103] focus-visible:outline-none"

type Fact = {
    label: string
    value: string
    icon: LucideIcon
}

function FactCard({ label, value, icon: Icon }: Fact) {
    return (
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0b0d] p-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-neutral-400">
                <Icon className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
                <p className="text-[10px] font-medium tracking-wide text-neutral-500 uppercase">
                    {label}
                </p>
                <p className="mt-0.5 truncate text-sm font-medium text-white">
                    {value}
                </p>
            </div>
        </div>
    )
}

export function JobDetailHeader({ job }: { job: JobListItem }) {
    const facts: Fact[] = [
        {
            label: "Salary Range",
            value: formatSalaryRange(job),
            icon: Wallet,
        },
        {
            label: "Location",
            value: getLocationLabel(job),
            icon: MapPin,
        },
        {
            label: "Job Type",
            value: job.jobType,
            icon: Briefcase,
        },
        job.experience
            ? {
                  label: "Experience",
                  value: job.experience,
                  icon: GraduationCap,
              }
            : {
                  label: "Deadline",
                  value: formatDeadline(job.deadline),
                  icon: CalendarDays,
              },
    ]
    const  { data: session } = useSession()
    const user = session?.user

    const router = useRouter()
    const handleApplyClick = async () => {
        if (!user) {
            router.push(`/sign-in?redirect=/browse-jobs/${job._id}`)
            return
        }

        if (user.role !== "seeker") {
            toast.error("Only job seekers can apply to jobs.")
            return
        }
        const countResult = await getapplicationsCount(`applicantId=${user.id}`)

        if(countResult.count>=10){
            router.push('/checkout')
            return
        } else{
            const application: NewApplication = {
                jobId: job._id,
                jobTitle: job.title,
                companyName: job.companyName,
                jobType: job.jobType,
                remote: job.remote,
                location: job.location,
                userId: user.id,
                userName: user.name,
                email: user.email,
            }

            try {
                const res = await ApplyToAJob(application)
                if (res.insertedId) {
                    toast.success("Application submitted successfully")
                    router.push("/browse-jobs")
                } else {
                    toast.error("Failed to submit application")
                }
            } catch {
                toast.error("Failed to submit application")
            }

        }

  
    }
    

    return (
                <div className="space-y-3">
            <section className="rounded-xl border border-white/10 bg-[#0b0b0d] p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-4">
                        <JobIcon
                            category={job.category}
                            className="size-14 rounded-xl [&_svg]:size-6"
                        />

                        <div className="min-w-0">
                            <h1 className="text-lg font-semibold text-white sm:text-xl">
                                {job.title}
                            </h1>

                            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                                <span className="text-sm text-neutral-400">
                                    {job.companyName || "Unknown company"}
                                </span>

                                <span
                                    aria-hidden="true"
                                    className="text-neutral-600"
                                >
                                    •
                                </span>

                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                                    <BadgeCheck
                                        className="size-3.5"
                                        aria-hidden="true"
                                    />
                                    Verified Employer
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        <button
                            type="button"
                            aria-label={`Save ${job.title}`}
                            className={`inline-flex size-10 items-center justify-center rounded-lg border border-white/10 text-neutral-400 transition-colors hover:border-white/20 hover:text-white ${focusRing}`}
                        >
                            <Bookmark className="size-4" aria-hidden="true" />
                        </button>

                        <Button
                            type="button"
                            onClick={handleApplyClick}
                            className={`inline-flex h-10 items-center justify-center rounded-lg bg-white px-5 text-sm font-medium text-[#010103] transition-colors hover:bg-neutral-200 ${focusRing}`}
                        >
                            Apply Now
                        </Button>
                    </div>
                </div>
            </section>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {facts.map((fact) => (
                    <FactCard key={fact.label} {...fact} />
                ))}
            </div>
        </div>
    )
}
