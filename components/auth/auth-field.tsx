"use client"

import * as React from "react"
import { Eye, EyeOff, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type AuthFieldProps = {
  id: string
  name: string
  label: string
  icon: LucideIcon
  type?: React.HTMLInputTypeAttribute
  placeholder?: string
  autoComplete?: string
  required?: boolean
  minLength?: number
  helper?: string
}

export function AuthField({
  id,
  name,
  label,
  icon: Icon,
  type = "text",
  placeholder,
  autoComplete,
  required,
  minLength,
  helper,
}: AuthFieldProps) {
  const [showPassword, setShowPassword] = React.useState(false)
  const isPassword = type === "password"

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-[13px] font-medium text-neutral-300"
      >
        {label}
      </label>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-neutral-500"
          aria-hidden="true"
        />
        <input
          id={id}
          name={name}
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          minLength={minLength}
          className={cn(
            "h-11 w-full rounded-xl border border-white/10 bg-[#101010] pl-10 text-sm text-white transition-colors placeholder:text-neutral-500 focus:border-[#5c53fe]/60 focus:ring-1 focus:ring-[#5c53fe]/30 focus:outline-none",
            isPassword ? "pr-11" : "pr-3.5",
          )}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-white/5 hover:text-neutral-200 focus-visible:ring-2 focus-visible:ring-[#5c53fe]/70 focus-visible:outline-none"
          >
            {showPassword ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {helper && <p className="text-xs text-neutral-500">{helper}</p>}
    </div>
  )
}
