"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  FileSearch,
  Search,
} from "lucide-react"
import { toast } from "react-toastify"

import {
  type Application,
  type ApplicationStatus,
} from "@/lib/actions/applications"
import { formatRelativeDate } from "@/lib/applications/format"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

/** Extra display-only fields the API may return alongside an application. */
export type ApplicationListItem = Application & {
  archived?: boolean
}

type ApplicationTab = "active" | "archived"

const PAGE_SIZE = 5

const statusStyles: Record<ApplicationStatus, string> = {
  Applied: "bg-neutral-500/10 text-neutral-300",
  "Under Review": "bg-amber-500/10 text-amber-400",
  Shortlisted: "bg-sky-500/10 text-sky-400",
  Rejected: "bg-red-500/10 text-red-400",
  Offered: "bg-emerald-500/10 text-emerald-400",
}

const statusDots: Record<ApplicationStatus, string> = {
  Applied: "bg-neutral-400",
  "Under Review": "bg-amber-400",
  Shortlisted: "bg-sky-400",
  Rejected: "bg-red-400",
  Offered: "bg-emerald-400",
}

const companyTones = [
  "bg-[#5c53fe]/15 text-[#a5a0ff]",
  "bg-sky-500/15 text-sky-400",
  "bg-emerald-500/15 text-emerald-400",
  "bg-amber-500/15 text-amber-400",
  "bg-pink-500/15 text-pink-400",
  "bg-orange-500/15 text-orange-400",
]

function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 border-0 px-2 py-0.5 text-[11px]",
        statusStyles[status]
      )}
    >
      <span
        className={cn("size-1.5 rounded-full", statusDots[status])}
        aria-hidden="true"
      />
      {status}
    </Badge>
  )
}

function CompanyMark({ name }: { name: string }) {
  const initial = name.trim().charAt(0).toUpperCase() || "?"
  const tone = companyTones[(name.charCodeAt(0) || 0) % companyTones.length]

  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/5 text-sm font-semibold",
        tone
      )}
      aria-hidden="true"
    >
      {initial}
    </span>
  )
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string
  value: string | number
  accent?: boolean
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0d] p-4">
      <p className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
        {label}
      </p>
      <p
        className={cn(
          "mt-2 text-2xl font-semibold text-white",
          accent && "text-emerald-400"
        )}
      >
        {value}
      </p>
    </div>
  )
}

export function ApplicationsView({
  applications,
}: {
  applications: ApplicationListItem[]
}) {
  const [tab, setTab] = useState<ApplicationTab>("active")
  const [query, setQuery] = useState("")
  const [page, setPage] = useState(1)

  const stats = useMemo(() => {
    const total = applications.length
    const shortlisted = applications.filter(
      (application) => application.status === "Shortlisted"
    ).length
    const interviews = applications.filter(
      (application) =>
        application.status === "Shortlisted" || application.status === "Offered"
    ).length
    const offers = applications.filter(
      (application) => application.status === "Offered"
    ).length

    return {
      total,
      shortlisted,
      interviews,
      successRate: total ? Math.round((offers / total) * 100) : 0,
    }
  }, [applications])

  const filteredApplications = useMemo(() => {
    const search = query.trim().toLowerCase()

    return applications.filter((application) => {
      const matchesTab =
        tab === "archived"
          ? Boolean(application.archived)
          : !application.archived

      if (!matchesTab) return false
      if (!search) return true

      return (
        application.jobTitle.toLowerCase().includes(search) ||
        application.companyName.toLowerCase().includes(search)
      )
    })
  }, [applications, query, tab])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApplications.length / PAGE_SIZE)
  )
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const visibleApplications = filteredApplications.slice(
    startIndex,
    startIndex + PAGE_SIZE
  )
  const endIndex = Math.min(startIndex + PAGE_SIZE, filteredApplications.length)

  const handleTabChange = (nextTab: ApplicationTab) => {
    setTab(nextTab)
    setPage(1)
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white sm:text-2xl">
            My Applications
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Track your job applications and interview progress in real-time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Application filters"
            className="inline-flex items-center rounded-lg border border-white/10 bg-[#0b0b0d] p-1"
          >
            {(["active", "archived"] as const).map((value) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={tab === value}
                onClick={() => handleTabChange(value)}
                className={cn(
                  "h-7 rounded-md px-3 text-xs font-medium capitalize transition-colors",
                  tab === value
                    ? "bg-white text-[#010103]"
                    : "text-neutral-400 hover:text-white"
                )}
              >
                {value}
              </button>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              toast.info("Exporting applications as PDF is coming soon")
            }
            className="h-9 gap-1.5 border-white/10 bg-[#0b0b0d] text-neutral-200 hover:bg-white/5 hover:text-white"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Export PDF
          </Button>
        </div>
      </header>

      <section
        aria-label="Application statistics"
        className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        <StatCard label="Total Applied" value={stats.total} />
        <StatCard label="Shortlisted" value={stats.shortlisted} />
        <StatCard label="Interviews" value={stats.interviews} />
        <StatCard label="Success Rate" value={`${stats.successRate}%`} accent />
      </section>

      <Card className="mt-4 gap-0 overflow-hidden border border-white/10 bg-[#0b0b0d] py-0 ring-0">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div className="relative w-full max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-neutral-500"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search applications..."
              aria-label="Search applications"
              className="h-8 border-white/10 bg-white/[0.03] pl-8 text-neutral-200 placeholder:text-neutral-500 focus-visible:border-[#5c53fe]/60 focus-visible:ring-[#5c53fe]/20"
            />
          </div>

          <p className="hidden text-xs text-neutral-500 sm:block">
            {filteredApplications.length}{" "}
            {filteredApplications.length === 1 ? "application" : "applications"}
          </p>
        </div>

        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="h-11 px-4 text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                Job Title
              </TableHead>
              <TableHead className="h-11 px-4 text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                Company
              </TableHead>
              <TableHead className="h-11 px-4 text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                Applied
              </TableHead>
              <TableHead className="h-11 px-4 text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                Status
              </TableHead>
              <TableHead className="h-11 px-4 text-right text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {visibleApplications.map((application) => (
              <TableRow
                key={`${application.jobId}-${application.appliedAt}`}
                className="border-white/5 hover:bg-white/[0.03]"
              >
                <TableCell className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <CompanyMark name={application.companyName} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {application.jobTitle}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-neutral-500">
                        {application.jobType}
                        <span className="mx-1 text-neutral-600">•</span>
                        {application.remote
                          ? "Remote"
                          : application.location || "On-site"}
                      </p>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3.5 text-sm text-neutral-300">
                  {application.companyName}
                </TableCell>

                <TableCell className="px-4 py-3.5 text-sm text-neutral-400">
                  {formatRelativeDate(application.appliedAt)}
                </TableCell>

                <TableCell className="px-4 py-3.5">
                  <StatusBadge status={application.status} />
                </TableCell>

                <TableCell className="px-4 py-3.5 text-right">
                  <Link
                    href={`/browse-jobs/${application.jobId}`}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-neutral-400 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    Details
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </TableCell>
              </TableRow>
            ))}

            {visibleApplications.length === 0 && (
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableCell colSpan={5} className="px-4 py-14 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <span className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-neutral-500">
                      <FileSearch className="size-4" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-medium text-neutral-300">
                      No applications found
                    </p>
                    <p className="text-xs text-neutral-500">
                      {tab === "archived"
                        ? "Archived applications will appear here."
                        : "Start applying to jobs and track them here."}
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-neutral-500">
            Showing {filteredApplications.length === 0 ? 0 : startIndex + 1}
            &ndash;{endIndex} of {filteredApplications.length} applications
          </p>

          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="text-neutral-400 hover:bg-white/5 hover:text-white"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </Button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (pageNumber) => (
                <Button
                  key={pageNumber}
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Page ${pageNumber}`}
                  aria-current={pageNumber === currentPage ? "page" : undefined}
                  onClick={() => setPage(pageNumber)}
                  className={cn(
                    "text-xs font-medium",
                    pageNumber === currentPage
                      ? "bg-white text-[#010103] hover:bg-neutral-200 hover:text-[#010103]"
                      : "text-neutral-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {pageNumber}
                </Button>
              )
            )}

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              className="text-neutral-400 hover:bg-white/5 hover:text-white"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
