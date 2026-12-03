import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { JobDetailBody } from "@/components/jobs/job-detail-body"
import { JobDetailHeader } from "@/components/jobs/job-detail-header"
import { SiteNavbar } from "@/components/site-navbar"
import { getJobById } from "@/lib/jobs/get-job-detail"
import { formatSalaryRange, getLocationLabel } from "@/lib/jobs/format"

type JobDetailsPageProps = {
    params: Promise<{ id: string }>
}

export async function generateMetadata({
    params,
}: JobDetailsPageProps): Promise<Metadata> {
    const { id } = await params
    const job = await getJobById(id)

    if (!job) {
        return { title: "Job Not Found | Hireloop" }
    }

    return {
        title: `${job.title} at ${job.companyName} | Hireloop`,
        description:
            job.description ??
            `${job.title} at ${job.companyName} in ${getLocationLabel(
                job,
            )}. ${job.jobType} · ${formatSalaryRange(job)}.`,
    }
}

const JobsDetailsPage = async ({ params }: JobDetailsPageProps) => {
    const { id } = await params
    const job = await getJobById(id)

    if (!job) {
        notFound()
    }

    return (
        <main className="min-h-screen bg-[#010103]">
            <SiteNavbar />

            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                <p className="text-xs text-neutral-500">
                    <span>Public</span>
                    <span className="mx-1 text-neutral-600">/</span>
                    <Link
                        href="/browse-jobs"
                        className="transition-colors hover:text-neutral-300"
                    >
                        Browse Jobs
                    </Link>
                    <span className="mx-1 text-neutral-600">/</span>
                    <span className="text-neutral-300">Job Details</span>
                </p>

                <div className="mt-4 space-y-4">
                    <JobDetailHeader job={job} />
                    <JobDetailBody job={job} />
                </div>
            </div>
        </main>
    )
}

export default JobsDetailsPage
