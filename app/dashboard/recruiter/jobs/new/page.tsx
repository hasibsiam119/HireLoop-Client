"use client"

import { useState } from "react"
import Link from "next/link"
import {
    ArrowRight,
    Building2,
    CalendarDays,
    ChevronRight,
    Laptop,
    MapPin,
} from "lucide-react"
import { toast } from "react-toastify"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { createJob } from "@/lib/actions/jobs"

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"] as const

type JobType = (typeof jobTypes)[number]

export type JobForm = {
    title: string
    companyName: string
    category: string
    jobType: JobType
    remote: boolean
    location: string
    deadline: string
    minSalary: string
    maxSalary: string
    frequency: string
    responsibilities: string
    qualifications: string
}

const initialForm: JobForm = {
    title: "",
    companyName: "HireFlow Network",
    category: "Engineering & Tech",
    jobType: "Full-time",
    remote: true,
    location: "",
    deadline: "",
    minSalary: "",
    maxSalary: "",
    frequency: "Per Hour",
    responsibilities: "",
    qualifications: "",
}

const inputClass =
    "h-10 rounded-lg border-white/10 bg-[#101010] px-3 text-sm text-white placeholder:text-neutral-600 focus-visible:border-[#5c53fe]/60 focus-visible:ring-[#5c53fe]/30"

const selectTriggerClass =
    "h-10 w-full rounded-lg border-white/10 bg-[#101010] px-3 text-sm text-white data-placeholder:text-neutral-600 focus-visible:border-[#5c53fe]/60 focus-visible:ring-[#5c53fe]/30"

const selectItemClass = "focus:bg-white/5 focus:text-white"

function Section({
    step,
    title,
    children,
}: {
    step: number
    title: string
    children: React.ReactNode
}) {
    return (
        <Card className="border border-white/10 bg-[#0b0b0d] ring-0">
            <CardContent className="space-y-5">
                <div className="flex items-center gap-2.5">
                    <span className="flex size-6 items-center justify-center rounded-md bg-[#5c53fe]/15 text-xs font-semibold text-[#a5a0ff]">
                        {step}
                    </span>
                    <h2 className="text-sm font-medium text-white">{title}</h2>
                </div>
                {children}
            </CardContent>
        </Card>
    )
}

function Field({
    label,
    htmlFor,
    required,
    className,
    children,
}: {
    label: string
    htmlFor?: string
    required?: boolean
    className?: string
    children: React.ReactNode
}) {
    return (
        <div className={cn("space-y-2", className)}>
            <Label htmlFor={htmlFor} className="text-xs font-medium text-neutral-300">
                {label}
                {required && <span className="text-[#5c53fe]">*</span>}
            </Label>
            {children}
        </div>
    )
}

const CreateNewJobs = () => {
    const [form, setForm] = useState<JobForm>(initialForm)

    const update = <K extends keyof JobForm>(key: K, value: JobForm[K]) => {
        setForm((current) => ({ ...current, [key]: value }))
    }

    const handleSubmit = async(event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        console.log("New job:", form)
        const result =await createJob(form)
        console.log("created Job",result);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
        >
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                        <Link
                            href="/dashboard/recruiter/jobs"
                            className="transition-colors hover:text-neutral-300"
                        >
                            Manage Jobs
                        </Link>
                        <ChevronRight className="size-3.5" />
                        <span>Create New Listing</span>
                    </div>
                    <h1 className="mt-2 text-2xl font-semibold text-white">Post a New Job</h1>
                    <p className="mt-1 text-sm text-neutral-400">
                        Fill in the position specifications to attract qualified talent
                        across our network.
                    </p>
                </div>
                <Button
                    type="submit"
                    className="h-10 gap-2 bg-[#5c53fe] px-5 text-white hover:bg-[#6d66ff]"
                >
                    Publish Job
                    <ArrowRight className="size-4" />
                </Button>
            </div>

            <div className="space-y-6">
                <Section step={1} title="Basic Information">
                    <Field label="Job Title" htmlFor="title" required>
                        <Input
                            id="title"
                            value={form.title}
                            onChange={(event) => update("title", event.target.value)}
                            placeholder="Frontend Developer"
                            className={inputClass}
                            required
                        />
                    </Field>

                    <div className="grid gap-4 md:grid-cols-2">
                        <Field label="Company Name" htmlFor="companyName" required>
                            <div className="relative">
                                <Building2 className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-500" />
                                <Input
                                    id="companyName"
                                    value={form.companyName}
                                    onChange={(event) =>
                                        update("companyName", event.target.value)
                                    }
                                    placeholder="HireFlow Network"
                                    className={cn(inputClass, "pl-9")}
                                    required
                                />
                            </div>
                        </Field>

                        <Field label="Job Category" htmlFor="category" required>
                            <Select
                                value={form.category}
                                onValueChange={(value) => update("category", value ?? "")}
                            >
                                <SelectTrigger id="category" className={selectTriggerClass}>
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent className="border border-white/10 bg-[#101010] text-neutral-200">
                                    {[
                                        "Engineering & Tech",
                                        "Design",
                                        "Product",
                                        "Marketing",
                                        "Sales",
                                        "Operations",
                                        "Finance",
                                        "Other",
                                    ].map((category) => (
                                        <SelectItem
                                            key={category}
                                            value={category}
                                            className={selectItemClass}
                                        >
                                            {category}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>
                    </div>

                    <Field label="Job Type" required>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {jobTypes.map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    aria-pressed={form.jobType === type}
                                    onClick={() => update("jobType", type)}
                                    className={cn(
                                        "h-10 rounded-lg border text-sm transition-colors",
                                        form.jobType === type
                                            ? "border-[#5c53fe] bg-[#5c53fe]/10 text-white"
                                            : "border-white/10 bg-[#101010] text-neutral-400 hover:border-white/20 hover:text-neutral-200",
                                    )}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </Field>
                </Section>

                <Section step={2} title="Location, Compensation & Timeline">
                    <div className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#101010] px-4 py-3">
                        <div className="flex items-center gap-3">
                            <Laptop className="size-5 text-neutral-400" />
                            <div>
                                <p className="text-sm font-medium text-white">
                                    Remote Work Allowed{" "}
                                    <span className="font-normal text-neutral-500">(optional)</span>
                                </p>
                                <p className="text-xs text-neutral-500">
                                    Enable worldwide or distributed candidate applications.
                                </p>
                            </div>
                        </div>
                        <Switch
                            checked={form.remote}
                            onCheckedChange={(checked) => update("remote", checked)}
                            className="data-checked:bg-[#5c53fe] data-unchecked:bg-white/15 [&_[data-slot=switch-thumb]]:bg-white"
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <Field label="Job Location" htmlFor="location" required>
                            <div className="relative">
                                <MapPin className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-500" />
                                <Input
                                    id="location"
                                    value={form.location}
                                    onChange={(event) => update("location", event.target.value)}
                                    placeholder="New York, USA"
                                    className={cn(inputClass, "pl-9")}
                                    required
                                />
                            </div>
                        </Field>

                        <Field label="Application Deadline" htmlFor="deadline">
                            <div className="relative">
                                <CalendarDays className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-500" />
                                <Input
                                    id="deadline"
                                    type="date"
                                    value={form.deadline}
                                    onChange={(event) => update("deadline", event.target.value)}
                                    className={cn(
                                        inputClass,
                                        "pl-9 [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:opacity-60",
                                    )}
                                />
                            </div>
                        </Field>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        <Field label="Min Salary / Rate" htmlFor="minSalary">
                            <Input
                                id="minSalary"
                                type="number"
                                min="0"
                                value={form.minSalary}
                                onChange={(event) => update("minSalary", event.target.value)}
                                placeholder="25"
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Max Salary / Rate" htmlFor="maxSalary">
                            <Input
                                id="maxSalary"
                                type="number"
                                min="0"
                                value={form.maxSalary}
                                onChange={(event) => update("maxSalary", event.target.value)}
                                placeholder="40"
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Frequency" htmlFor="frequency">
                            <Select
                                value={form.frequency}
                                onValueChange={(value) => update("frequency", value ?? "")}
                            >
                                <SelectTrigger id="frequency" className={selectTriggerClass}>
                                    <SelectValue placeholder="Select frequency" />
                                </SelectTrigger>
                                <SelectContent className="border border-white/10 bg-[#101010] text-neutral-200">
                                    {["Per Hour", "Per Month", "Per Year"].map((frequency) => (
                                        <SelectItem
                                            key={frequency}
                                            value={frequency}
                                            className={selectItemClass}
                                        >
                                            {frequency}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>
                    </div>
                </Section>

                <Section step={3} title="Responsibilities & Requirements">
                    <Field label="Key Responsibilities" htmlFor="responsibilities" required>
                        <Textarea
                            id="responsibilities"
                            value={form.responsibilities}
                            onChange={(event) =>
                                update("responsibilities", event.target.value)
                            }
                            placeholder="Showcase your commitment to delivering exceptional user interfaces and digital experiences."
                            className="min-h-28 rounded-lg border-white/10 bg-[#101010] px-3 py-2 text-sm text-white placeholder:text-neutral-600 focus-visible:border-[#5c53fe]/60 focus-visible:ring-[#5c53fe]/30"
                            required
                        />
                    </Field>

                    <Field label="Qualifications & Requirements" htmlFor="qualifications" required>
                        <Textarea
                            id="qualifications"
                            value={form.qualifications}
                            onChange={(event) =>
                                update("qualifications", event.target.value)
                            }
                            placeholder="List the required skills, experience, and education for this role."
                            className="min-h-28 rounded-lg border-white/10 bg-[#101010] px-3 py-2 text-sm text-white placeholder:text-neutral-600 focus-visible:border-[#5c53fe]/60 focus-visible:ring-[#5c53fe]/30"
                            required
                        />
                    </Field>
                </Section>
            </div>
        </form>
    )
}

export default CreateNewJobs
