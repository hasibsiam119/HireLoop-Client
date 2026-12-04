"use client"

import Link from "next/link"
import { toast } from "react-toastify"
import {
    ArrowLeft,
    Check,
    CreditCard,
    Lock,
    ShieldCheck,
    Sparkles,
} from "lucide-react"

import { SiteNavbar } from "@/components/site-navbar"
import { cn } from "@/lib/utils"

const PLAN = {
    name: "HireLoop Pro",
    description: "For job seekers who want an edge.",
    price: 19,
    interval: "month",
    features: [
        "Unlimited job applications",
        "Priority visibility to recruiters",
        "AI-powered resume review",
        "Early access to new job listings",
    ],
}

const focusRing =
    "outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#010103]"

const formatPrice = (amount: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount)

const PaymentPage = () => {
    const handlePay = () => {
        // TODO: Connect Stripe Checkout.
        // 1. Create a Checkout Session on the server (e.g. POST /api/checkout).
        // 2. Read the returned session URL.
        // 3. Redirect the browser with window.location.href = session.url.
        toast.info("Stripe checkout will be connected soon.")
    }

    return (
        <main className="min-h-screen bg-[#010103] text-neutral-100">
            <SiteNavbar />

            <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
                <p className="text-xs text-neutral-500">
                    <Link
                        href="/"
                        className={cn(
                            "rounded-sm transition-colors hover:text-neutral-300",
                            focusRing,
                        )}
                    >
                        Home
                    </Link>
                    <span className="mx-1 text-neutral-600">/</span>
                    <span className="text-neutral-300">Payment</span>
                </p>

                <div className="mt-4">
                    <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                        Complete your payment
                    </h1>
                    <p className="mt-2 text-sm text-neutral-400">
                        You&apos;re one step away from unlocking everything{" "}
                        {PLAN.name} has to offer.
                    </p>
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
                    {/* Left: plan + payment details */}
                    <div className="space-y-6">
                        <section className="rounded-2xl border border-white/10 bg-[#0b0b0d] p-5 sm:p-6">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#5c53fe]/15 text-[#8b8bf5]">
                                        <Sparkles className="size-5" />
                                    </span>
                                    <div>
                                        <h2 className="text-base font-medium text-white">
                                            {PLAN.name}
                                        </h2>
                                        <p className="text-sm text-neutral-400">
                                            {PLAN.description}
                                        </p>
                                    </div>
                                </div>
                                <span className="shrink-0 rounded-full border border-[#5c53fe]/30 bg-[#5c53fe]/10 px-3 py-1 text-xs font-medium text-[#a5a5ff]">
                                    Pro
                                </span>
                            </div>

                            <ul className="mt-5 space-y-3">
                                {PLAN.features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-center gap-3 text-sm text-neutral-300"
                                    >
                                        <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                                            <Check className="size-3.5" />
                                        </span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className="rounded-2xl border border-white/10 bg-[#0b0b0d] p-5 sm:p-6">
                            <div className="flex items-center gap-3">
                                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/5 text-neutral-300">
                                    <CreditCard className="size-5" />
                                </span>
                                <div>
                                    <h2 className="text-base font-medium text-white">
                                        Payment method
                                    </h2>
                                    <p className="text-sm text-neutral-400">
                                        You&apos;ll enter your card details on Stripe.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 flex flex-wrap items-center gap-2">
                                {["VISA", "Mastercard", "AMEX", "Apple Pay", "Google Pay"].map(
                                    (method) => (
                                        <span
                                            key={method}
                                            className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] font-medium tracking-wide text-neutral-300"
                                        >
                                            {method}
                                        </span>
                                    ),
                                )}
                            </div>

                            <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                                <p className="text-xs leading-relaxed text-neutral-400">
                                    Payments are encrypted and processed securely by
                                    Stripe. {PLAN.name} never stores your card details.
                                </p>
                            </div>
                        </section>
                    </div>

                    {/* Right: order summary */}
                    <aside className="rounded-2xl border border-white/10 bg-[#0b0b0d] p-5 sm:p-6 lg:sticky lg:top-28">
                        <h2 className="text-base font-medium text-white">
                            Order summary
                        </h2>

                        <dl className="mt-5 space-y-3 text-sm">
                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-neutral-400">Plan</dt>
                                <dd className="text-right font-medium text-neutral-200">
                                    {PLAN.name}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-neutral-400">Billing</dt>
                                <dd className="text-right text-neutral-300">
                                    Monthly
                                </dd>
                            </div>
                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-neutral-400">Subtotal</dt>
                                <dd className="text-right text-neutral-300">
                                    {formatPrice(PLAN.price)}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-neutral-400">Tax</dt>
                                <dd className="text-right text-neutral-500">
                                    Calculated at checkout
                                </dd>
                            </div>
                        </dl>

                        <div className="my-5 h-px bg-white/10" />

                        <div className="flex items-end justify-between gap-4">
                            <span className="text-sm text-neutral-300">
                                Total due today
                            </span>
                            <span className="text-xl font-semibold text-white">
                                {formatPrice(PLAN.price)}
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={handlePay}
                            className={cn(
                                "mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#5c53fe] px-5 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(92,83,254,0.8)] transition-colors hover:bg-[#6d66ff] active:translate-y-px",
                                focusRing,
                            )}
                        >
                            <Lock className="size-4" />
                            Pay {formatPrice(PLAN.price)}
                        </button>

                        <p className="mt-4 text-center text-xs leading-relaxed text-neutral-500">
                            By continuing, you agree to our terms of service and
                            privacy policy. Cancel anytime.
                        </p>

                        <Link
                            href="/"
                            className={cn(
                                "mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm text-neutral-400 transition-colors hover:bg-white/5 hover:text-white",
                                focusRing,
                            )}
                        >
                            <ArrowLeft className="size-4" />
                            Back to home
                        </Link>
                    </aside>
                </div>
            </div>
        </main>
    )
}

export default PaymentPage
