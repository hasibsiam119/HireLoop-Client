import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignInForm } from "@/components/auth/sign-in-form"

export const metadata: Metadata = {
  title: "Sign In | Hireloop",
}

export default function SignInPage() {
  return (
    <AuthShell
      badge="Welcome back"
      title="Sign in to Hireloop"
      description="Pick up where you left off. Track applications, revisit saved roles, and keep your job search moving."
    >
      <SignInForm />
    </AuthShell>
  )
}
