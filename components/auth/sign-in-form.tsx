"use client"

import * as React from "react"
import Link from "next/link"
import { Lock, Mail } from "lucide-react"

import { AuthField } from "@/components/auth/auth-field"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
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

export  function SignInForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get("redirect") || "/"
 async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
   
    const formData = new FormData(event.currentTarget)
   const values = Object.fromEntries(formData.entries()) as {  email: string, password: string }
    const { data, error } = await authClient.signIn.email({
    ...values,
      callbackURL: redirectTo,
    
    })

      if(error){
          toast.error(error.message ?? "Unable to SignUp. Please try again.",)
          return
        }
        toast.success("Welcome Back!")
        router.refresh()
        router.push('/')
    console.log(data);
    console.log("Sign in form data:", values)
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
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          icon={Lock}
          required
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* <div className="flex items-center gap-2">
            <Checkbox id="rememberMe" name="rememberMe" />
            <label
              htmlFor="rememberMe"
              className="cursor-pointer text-[13px] text-neutral-400 select-none"
            >
              Remember me
            </label>
          </div> */}
          <Link
            href="/forgot-password"
            className="text-[13px] font-medium text-[#8b8bf5] transition-colors hover:text-[#a5a5ff]"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className={cn(
            "inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#5c53fe] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6d66ff]",
            focusRing,
          )}
        >
          Sign In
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
        New to Hireloop?{" "}
        <Link
          href="/sign-up"
          className="font-medium text-[#8b8bf5] transition-colors hover:text-[#a5a5ff]"
        >
          Create an account
        </Link>
      </p>
    </div>
  )
}
