"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { LogOut, Menu, X } from "lucide-react"

import logo from "@/app/assets/images/logo.png"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";


const navLinks = [
  { label: "Browse Jobs", href: "/browse-jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
]

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#010103]"

export function SiteNavbar() {
  const [open, setOpen] = React.useState(false)

  // Close the mobile menu with Escape.
  React.useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  // Close the mobile menu when switching to the desktop layout.
  React.useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)")

    function onChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpen(false)
      }
    }

    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  const {data: session } = authClient.useSession()
  const user = session?.user
  const displayName = user?.name?.trim() || "HireLoop Member";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "TW";

  const handleSignout = async () => {
    await authClient.signOut();
  };
  const navLinks = [
    { label: "Browse Jobs", href: "/browse-jobs" },
    { label: "Company", href: "/company" },
    { label: "Pricing", href: "/pricing" },
    { label: "Dashboard", href: `dashboard/${user?.role}`},
  ]


  return (
    <header className="sticky top-0 z-50 w-full bg-[#010103] px-4 pt-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Main navigation"
        className="mx-auto w-full max-w-7xl rounded-2xl border border-white/[0.06] bg-[#161616]/90 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-xl"
      >
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            aria-label="Hireloop home"
            className={cn("shrink-0 rounded-md transition-opacity hover:opacity-90", focusRing)}
            onClick={() => setOpen(false)}
          >
            <Image
              src={logo}
              alt="Hireloop"
              loading="eager"
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <div className="hidden items-center gap-5 md:flex lg:gap-8">
            <div className="flex items-center gap-5 lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md text-[13px] font-medium text-neutral-300 transition-colors hover:text-white",
                    focusRing,
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <span aria-hidden="true" className="h-5 w-px bg-white/10" />

              {
                !user? 
                <div className="flex items-center gap-4 lg:gap-6">
                  <Link
                    href="/sign-in"
                    className={cn(
                      "rounded-md text-[13px] font-medium text-[#8b8bf5] transition-colors hover:text-[#a5a5ff]",
                      focusRing,
                    )}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/sign-up"
                    className={cn(
                      "inline-flex h-10 items-center justify-center rounded-[10px] bg-[#5c53fe] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#6d66ff]",
                      focusRing,
                    )}
                  >
                    Get Started
                  </Link>
                </div> 
                :
                <div className="flex items-center gap-4 lg:gap-6">
                  <Avatar
                    size="lg"
                    className="ring-2 ring-secondary transition-shadow duration-200 group-hover:ring-primary/25"
                  >
                    <AvatarImage src={user?.image || undefined} alt={displayName} />
                    <AvatarFallback className="bg-secondary text-sm font-semibold text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    onClick={handleSignout}
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10"
                  >
                    <LogOut className="size-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </div>
              }
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-lg text-neutral-200 transition-colors hover:bg-white/5 hover:text-white md:hidden",
              focusRing,
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <div
          id="mobile-navigation"
          inert={!open}
          aria-hidden={!open}
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out md:hidden",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className="border-t border-white/[0.06] px-3 py-3">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/5 hover:text-white",
                      focusRing,
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="my-3 h-px bg-white/[0.06]" />

        {!user?
                <div className="flex flex-col gap-2">
                  <Link
                    href="/sign-in"
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium text-[#8b8bf5] transition-colors hover:bg-white/5 hover:text-[#a5a5ff]",
                      focusRing,
                    )}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/sign-up"
                    onClick={() => setOpen(false)}
                    className={cn(
                      "inline-flex h-11 items-center justify-center rounded-[10px] bg-[#5c53fe] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6d66ff]",
                      focusRing,
                    )}
                  >
                    Get Started
                  </Link>
                </div>
                :
                <div className="flex flex-col gap-2">
                  <Avatar
                    size="lg"
                    className="ring-2 ring-secondary transition-shadow duration-200 group-hover:ring-primary/25"
                  >
                    <AvatarImage src={user?.image || undefined} alt={displayName} />
                    <AvatarFallback className="bg-secondary text-sm font-semibold text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    onClick={handleSignout}
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10"
                  >
                    <LogOut className="size-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </div>

      }
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
