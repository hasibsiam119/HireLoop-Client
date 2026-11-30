"use client"

import type * as React from "react"
import type { LucideIcon } from "lucide-react"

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
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const inputClass =
    "h-10 rounded-lg border-white/10 bg-[#101010] px-3 text-sm text-white placeholder:text-neutral-600 focus-visible:border-[#5c53fe]/60 focus-visible:ring-[#5c53fe]/30"

const selectTriggerClass =
    "h-10 w-full rounded-lg border-white/10 bg-[#101010] px-3 text-sm text-white data-placeholder:text-neutral-600 focus-visible:border-[#5c53fe]/60 focus-visible:ring-[#5c53fe]/30"

const selectItemClass = "focus:bg-white/5 focus:text-white"

const textareaClass =
    "min-h-28 rounded-lg border-white/10 bg-[#101010] px-3 py-2 text-sm text-white placeholder:text-neutral-600 focus-visible:border-[#5c53fe]/60 focus-visible:ring-[#5c53fe]/30"

export function Section({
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

export function Field({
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
            <Label
                htmlFor={htmlFor}
                className="text-xs font-medium text-neutral-300"
            >
                {label}
                {required && <span className="text-[#5c53fe]">*</span>}
            </Label>
            {children}
        </div>
    )
}

type TextFieldProps = React.ComponentProps<"input"> & {
    id: string
    label: string
    icon?: LucideIcon
}

export function TextField({
    id,
    label,
    icon: Icon,
    required,
    className,
    ...props
}: TextFieldProps) {
    const input = (
        <Input
            id={id}
            required={required}
            className={cn(inputClass, Icon && "pl-9", className)}
            {...props}
        />
    )

    return (
        <Field label={label} htmlFor={id} required={required}>
            {Icon ? (
                <div className="relative">
                    <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-500" />
                    {input}
                </div>
            ) : (
                input
            )}
        </Field>
    )
}

type SelectFieldProps = {
    id: string
    label: string
    required?: boolean
    value?: string | null
    onValueChange?: (value: string | null) => void
    placeholder?: string
    options: readonly string[]
}

export function SelectField({
    id,
    label,
    required,
    value,
    onValueChange,
    placeholder,
    options,
}: SelectFieldProps) {
    return (
        <Field label={label} htmlFor={id} required={required}>
            <Select value={value} onValueChange={onValueChange}>
                <SelectTrigger id={id} className={selectTriggerClass}>
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent className="border border-white/10 bg-[#101010] text-neutral-200">
                    {options.map((option) => (
                        <SelectItem
                            key={option}
                            value={option}
                            className={selectItemClass}
                        >
                            {option}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </Field>
    )
}

type TextareaFieldProps = React.ComponentProps<"textarea"> & {
    id: string
    label: string
}

export function TextareaField({
    id,
    label,
    required,
    className,
    ...props
}: TextareaFieldProps) {
    return (
        <Field label={label} htmlFor={id} required={required}>
            <Textarea
                id={id}
                required={required}
                className={cn(textareaClass, className)}
                {...props}
            />
        </Field>
    )
}
