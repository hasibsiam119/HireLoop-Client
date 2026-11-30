import { JobCard } from "@/components/jobs/job-card"
import { JobFilters } from "@/components/jobs/job-filters"
import { JobPagination } from "@/components/jobs/job-pagination"
import { JobSearch } from "@/components/jobs/job-search"
import { JobSort } from "@/components/jobs/job-sort"
import { SiteNavbar } from "@/components/site-navbar"
import { getJobList } from "@/lib/jobs/get-job-list"

const BrowseJobsPage = async ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) => {
    const search = await searchParams
    const params = new URLSearchParams()

    for (const [key, value] of Object.entries(search)) {
        if (typeof value === "string") params.set(key, value)
    }

    const jobs = await getJobList(params.toString())
    const jobTypeCounts = jobs.reduce<Record<string, number>>((counts, job) => {
        counts[job.jobType] = (counts[job.jobType] ?? 0) + 1
        return counts
    }, {})
    const categoryCounts = jobs.reduce<Record<string, number>>((counts, job) => {
        counts[job.category] = (counts[job.category] ?? 0) + 1
        return counts
    }, {})
    const remoteCount = jobs.filter((job) => job.remote).length

    return (
        <main className="min-h-screen bg-[#010103]">
            <SiteNavbar />

            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                <p className="text-xs text-neutral-500">
                    <span>Public</span>
                    <span className="mx-1 text-neutral-600">/</span>
                    <span className="text-neutral-300">Browse Jobs</span>
                </p>

                <div className="mt-4">
                    <JobSearch />
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
                    <aside>
                        <JobFilters
                            jobTypeCounts={jobTypeCounts}
                            categoryCounts={categoryCounts}
                            remoteCount={remoteCount}
                        />
                    </aside>

                    <section className="min-w-0">
                        <div className="flex items-center justify-between gap-4">
                            <h1 className="text-sm font-medium text-white sm:text-base">
                                Found{" "}
                                <span className="font-semibold">
                                    {jobs.length.toLocaleString("en-US")}
                                </span>{" "}
                                Professional Jobs
                            </h1>
                            <JobSort />
                        </div>

                        <div className="mt-4 space-y-3">
                            {jobs.length === 0 ? (
                                <div className="rounded-xl border border-white/10 bg-[#0b0b0d] p-10 text-center text-sm text-neutral-500">
                                    No jobs found. Try a different search.
                                </div>
                            ) : (
                                jobs.map((job) => (
                                    <JobCard key={job._id} job={job} />
                                ))
                            )}
                        </div>

                        {jobs.length > 0 && <JobPagination />}
                    </section>
                </div>
            </div>
        </main>
    )
}

export default BrowseJobsPage
