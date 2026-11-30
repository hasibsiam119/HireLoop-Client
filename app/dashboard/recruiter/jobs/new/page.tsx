"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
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
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { createJob } from "@/lib/actions/jobs"
import {
    JOB_CATEGORIES,
    JOB_TYPES,
    SALARY_FREQUENCIES,
    type JobForm,
} from "@/lib/types/jobs"
import { Field, Section, SelectField, TextareaField, TextField } from "./form-fields"

export type { JobForm, JobType } from "@/lib/types/jobs"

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

const CreateNewJobs = () => {
    const [form, setForm] = useState<JobForm>(initialForm)
    const router = useRouter()
    const update = <K extends keyof JobForm>(key: K, value: JobForm[K]) => {
        setForm((current) => ({ ...current, [key]: value }))
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        try {
            const result = await createJob(form)
            if (result) {
                toast.success("Job posted successfully")
                router.push("/dashboard/recruiter/jobs")
            } else {
                toast.error("Failed to post job")
            }
        } catch {
            toast.error("Failed to post job")
        }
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
                    <TextField
                        id="title"
                        label="Job Title"
                        required
                        value={form.title}
                        onChange={(event) => update("title", event.target.value)}
                        placeholder="Frontend Developer"
                    />

                    <div className="grid gap-4 md:grid-cols-2">
                        <TextField
                            id="companyName"
                            label="Company Name"
                            required
                            icon={Building2}
                            value={form.companyName}
                            onChange={(event) =>
                                update("companyName", event.target.value)
                            }
                            placeholder="HireFlow Network"
                        />

                        <SelectField
                            id="category"
                            label="Job Category"
                            required
                            value={form.category}
                            onValueChange={(value) => update("category", value ?? "")}
                            placeholder="Select a category"
                            options={JOB_CATEGORIES}
                        />
                    </div>

                    <Field label="Job Type" required>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {JOB_TYPES.map((type) => (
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
                        <TextField
                            id="location"
                            label="Job Location"
                            required
                            icon={MapPin}
                            value={form.location}
                            onChange={(event) => update("location", event.target.value)}
                            placeholder="New York, USA"
                        />

                        <TextField
                            id="deadline"
                            label="Application Deadline"
                            type="date"
                            icon={CalendarDays}
                            value={form.deadline}
                            onChange={(event) => update("deadline", event.target.value)}
                            className="pl-9 [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:opacity-60"
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        <TextField
                            id="minSalary"
                            label="Min Salary / Rate"
                            type="number"
                            min="0"
                            value={form.minSalary}
                            onChange={(event) => update("minSalary", event.target.value)}
                            placeholder="25"
                        />

                        <TextField
                            id="maxSalary"
                            label="Max Salary / Rate"
                            type="number"
                            min="0"
                            value={form.maxSalary}
                            onChange={(event) => update("maxSalary", event.target.value)}
                            placeholder="40"
                        />

                        <SelectField
                            id="frequency"
                            label="Frequency"
                            value={form.frequency}
                            onValueChange={(value) => update("frequency", value ?? "")}
                            placeholder="Select frequency"
                            options={SALARY_FREQUENCIES}
                        />
                    </div>
                </Section>

                <Section step={3} title="Responsibilities & Requirements">
                    <TextareaField
                        id="responsibilities"
                        label="Key Responsibilities"
                        required
                        value={form.responsibilities}
                        onChange={(event) =>
                            update("responsibilities", event.target.value)
                        }
                        placeholder="Showcase your commitment to delivering exceptional user interfaces and digital experiences."
                    />

                    <TextareaField
                        id="qualifications"
                        label="Qualifications & Requirements"
                        required
                        value={form.qualifications}
                        onChange={(event) =>
                            update("qualifications", event.target.value)
                        }
                        placeholder="List the required skills, experience, and education for this role."
                    />
                </Section>
            </div>
        </form>
    )
}

export default CreateNewJobs
