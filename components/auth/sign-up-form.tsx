"use client"

import * as React from "react"
import Link from "next/link"
import { Briefcase, ImageIcon, Lock, Mail, Search, ShieldCheck, User } from "lucide-react"

import { AuthField } from "@/components/auth/auth-field"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { Toast } from "@base-ui/react"
import { toast } from "react-toastify"
import { useRouter, useSearchParams } from "next/navigation"

function GoogleIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.26-2.08 3.54-5.15 3.54-8.87z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.11 0-5.74-2.1-6.68-4.93H1.31v3.09A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.32 14.32a7.2 7.2 0 0 1 0-4.64V6.59H1.31a12 12 0 0 0 0 10.82l4.01-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.31 6.59l4.01 3.09C6.26 6.85 8.89 4.75 12 4.75z"
      />
    </svg>
  );
}


const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#5c53fe]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#010103]"

const ROLES = [
  {
    value: "seeker",
    label: "Seeker",
    description: "Looking for a job",
    icon: Search,
  },
  {
    value: "recruiter",
    label: "Recruiter",
    description: "Hiring talent",
    icon: Briefcase,
  },
  {
    value: "admin",
    label: "Admin",
    description: "Managing the platform",
    icon: ShieldCheck,
  },
] as const

type Role = (typeof ROLES)[number]["value"]

export function SignUpForm() {
  const router = useRouter()
  const [role, setRole] = React.useState<Role>("seeker")
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get("redirect") || "/"
  console.log(redirectTo);
 async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
   const values = Object.fromEntries(formData.entries()) as { name: string, image: string, email: string, password: string }

    const payload = {
      ...values,
      role,
      callbackURL: redirectTo, // A URL to redirect to after the user verifies their email (optional)
    }

    const { data, error } = await authClient.signUp.email(payload)
    if(error){
      toast.error(error.message ?? "Unable to SignUp. Please try again.",)
      return
    }
   toast.success("Account created successfully!")
    router.refresh()
    router.push('/')
  }
  const handleGoogle = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });

    if (error) {
      toast.error(
        error.message ?? "Unable to continue with Google. Please try again.",
      );
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b0b0d]/90 p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthField
          id="name"
          name="name"
          label="Full name"
          placeholder="Jane Doe"
          autoComplete="name"
          icon={User}
          required
        />
        <AuthField
          id="email"
          name="email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          icon={Mail}
          required
        />
        <AuthField
          id="image"
          name="image"
          label="Image Address"
          type="url"
          placeholder="https://example.com/photo.jpg"
          autoComplete="email"
          icon={ImageIcon}
         
        />
        <AuthField
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Create a password"
          autoComplete="new-password"
          icon={Lock}
          required
          minLength={8}
          helper="Use at least 8 characters."
        />

        <fieldset className="space-y-2.5">
          <legend className="text-[13px] font-medium text-neutral-300">
            I am joining as
          </legend>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {ROLES.map((option) => {
              const Icon = option.icon
              const selected = role === option.value
              return (
                <label
                  key={option.value}
                  className={cn(
                    "flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition-colors",
                    "focus-within:ring-2 focus-within:ring-[#5c53fe]/70 focus-within:ring-offset-2 focus-within:ring-offset-[#0b0b0d]",
                    selected
                      ? "border-[#5c53fe]/60 bg-[#5c53fe]/10"
                      : "border-white/10 bg-[#101010] hover:border-white/20",
                  )}
                >
                  <input
                    type="radio"
                    name="role"
                    value={option.value}
                    required
                    checked={selected}
                    onChange={() => setRole(option.value)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full border transition-colors",
                      selected
                        ? "border-[#5c53fe] bg-[#5c53fe]"
                        : "border-white/30 bg-[#0b0b0d]",
                    )}
                  >
                    {selected && (
                      <span className="size-1.5 rounded-full bg-white" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-[13px] font-medium text-white">
                      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-neutral-500">
                      {option.description}
                    </span>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="flex items-start gap-2.5">
          <Checkbox
            id="terms"
            name="terms"
            required
            className="mt-0.5"
          />
          <label
            htmlFor="terms"
            className="cursor-pointer text-[13px] leading-relaxed text-neutral-400 select-none"
          >
            I agree to the{" "}
            <Link
              href="/terms"
              onClick={(event) => event.stopPropagation()}
              className="text-[#8b8bf5] underline-offset-2 hover:text-[#a5a5ff] hover:underline"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              onClick={(event) => event.stopPropagation()}
              className="text-[#8b8bf5] underline-offset-2 hover:text-[#a5a5ff] hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        <button
          type="submit"
          className={cn(
            "inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#5c53fe] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6d66ff]",
            focusRing,
          )}
        >
          Create Account
        </button>

        <div className="my-6 flex items-center gap-3">
          <span aria-hidden className="h-px flex-1 bg-border" />
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Or continue with
          </span>
          <span aria-hidden className="h-px flex-1 bg-border" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-secondary/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:hover:bg-white/5"
        >
          <GoogleIcon />
          Continue with Google
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-400">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-[#8b8bf5] transition-colors hover:text-[#a5a5ff]"
        >
          Sign in
        </Link>
      </p>
    </div>
  )
}
