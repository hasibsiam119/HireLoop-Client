import {
    Briefcase,
    Code2,
    Megaphone,
    Package,
    Palette,
    Settings2,
    TrendingUp,
    Wallet,
    type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

const categoryConfig: Record<string, { icon: LucideIcon; className: string }> = {
    "Engineering & Tech": { icon: Code2, className: "bg-[#5c53fe]/15 text-[#a5a0ff]" },
    Design: { icon: Palette, className: "bg-orange-500/15 text-orange-400" },
    Product: { icon: Package, className: "bg-sky-500/15 text-sky-400" },
    Marketing: { icon: Megaphone, className: "bg-pink-500/15 text-pink-400" },
    Sales: { icon: TrendingUp, className: "bg-emerald-500/15 text-emerald-400" },
    Operations: { icon: Settings2, className: "bg-neutral-500/15 text-neutral-300" },
    Finance: { icon: Wallet, className: "bg-teal-500/15 text-teal-400" },
}

const fallbackCategory = {
    icon: Briefcase,
    className: "bg-white/10 text-neutral-300",
}

export function JobIcon({
    category,
    className,
}: {
    category: string
    className?: string
}) {
    const { icon: Icon, className: iconClassName } =
        categoryConfig[category] ?? fallbackCategory

    return (
        <span
            className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-lg",
                iconClassName,
                className,
            )}
        >
            <Icon className="size-4" />
        </span>
    )
}
