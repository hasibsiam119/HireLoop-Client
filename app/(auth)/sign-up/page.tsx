import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignUpForm } from "@/components/auth/sign-up-form"

export const metadata: Metadata = {
  title: "Create Account | Hireloop",
}

export default function SignUpPage() {
  return (
    <AuthShell
      badge="Get started"
      title="Create your Hireloop account"
      description="Join thousands of professionals finding better roles, faster. It only takes a minute."
    >
      <SignUpForm />
    </AuthShell>
  )
}
