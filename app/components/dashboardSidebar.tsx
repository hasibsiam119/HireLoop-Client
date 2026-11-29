"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    Bookmark,
    Briefcase,
    Building2,
    CreditCard,
    FileText,
    LayoutDashboard,
    Plus,
    Settings,
    Users,
    type LucideIcon,
} from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useSession } from "@/lib/auth-client"

export type UserRole = "seeker" | "recruiter" | "admin"

export type MenuItem = {
    id: string
    name: string
    url: string
    icon: LucideIcon
}

export const menuItemsByRole: Record<UserRole, MenuItem[]> = {
    seeker: [
        {
            id: "seeker-dashboard",
            name: "Dashboard",
            url: "/dashboard/seeker",
            icon: LayoutDashboard,
        },
        {
            id: "seeker-jobs",
            name: "Jobs",
            url: "/dashboard/seeker/jobs",
            icon: Briefcase,
        },
        {
            id: "seeker-saved-jobs",
            name: "Saved Jobs",
            url: "/dashboard/seeker/saved-jobs",
            icon: Bookmark,
        },
        {
            id: "seeker-applications",
            name: "Applications",
            url: "/dashboard/seeker/applications",
            icon: FileText,
        },
        {
            id: "seeker-billing",
            name: "Billing",
            url: "/dashboard/seeker/billing",
            icon: CreditCard,
        },
        {
            id: "seeker-settings",
            name: "Settings",
            url: "/dashboard/seeker/settings",
            icon: Settings,
        },
    ],
    recruiter: [
        {
            id: "recruiter-dashboard",
            name: "Dashboard",
            url: "/dashboard/recruiter",
            icon: LayoutDashboard,
        },
        {
            id: "recruiter-add-jobs",
            name: "Add Job",
            url: "/dashboard/recruiter/jobs/new",
            icon: Plus,
        },
        {
            id: "recruiter-manage-jobs",
            name: "Manage Jobs",
            url: "/dashboard/recruiter/jobs",
            icon: Briefcase,
        },
        {
            id: "recruiter-applications",
            name: "Applications",
            url: "/dashboard/recruiter/applications",
            icon: FileText,
        },
        {
            id: "recruiter-settings",
            name: "Settings",
            url: "/dashboard/recruiter/settings",
            icon: Settings,
        },
    ],
    admin: [
        {
            id: "admin-dashboard",
            name: "Dashboard",
            url: "/dashboard/admin",
            icon: LayoutDashboard,
        },
        {
            id: "admin-users",
            name: "Users",
            url: "/dashboard/admin/users",
            icon: Users,
        },
        {
            id: "admin-companies",
            name: "Companies",
            url: "/dashboard/admin/companies",
            icon: Building2,
        },
        {
            id: "admin-jobs",
            name: "Jobs",
            url: "/dashboard/admin/jobs",
            icon: Briefcase,
        },
        {
            id: "admin-payments",
            name: "Payments",
            url: "/dashboard/admin/payments",
            icon: CreditCard,
        },
        {
            id: "admin-settings",
            name: "Settings",
            url: "/dashboard/admin/settings",
            icon: Settings,
        },
    ],
}

const isUserRole = (value: unknown): value is UserRole =>
    value === "seeker" || value === "recruiter" || value === "admin"

const isUrlActive = (pathname: string, url: string) =>
    pathname === url || pathname.startsWith(`${url}/`)

export function DashboardSidebar() {
    const { data: session } = useSession()
    const pathname = usePathname()

    const role: UserRole = isUserRole(session?.user?.role)
        ? session.user.role
        : "seeker"

    const menuItems = menuItemsByRole[role]
    console.log(role);
    // Longest matching url wins, so /dashboard/seeker doesn't stay active
    // while visiting /dashboard/seeker/jobs.
    const activeUrl = menuItems
        .map((item) => item.url)
        .filter((url) => isUrlActive(pathname, url))
        .sort((a, b) => b.length - a.length)[0]

    return (
        <Sidebar>
            <SidebarHeader />
            <SidebarContent>
                <SidebarGroup>
                    <SidebarMenu>
                        {menuItems.map((item) => (
                            <SidebarMenuItem key={item.id}>
                                <SidebarMenuButton
                                    isActive={item.url === activeUrl}
                                    render={<Link href={item.url} />}
                                >
                                    <item.icon />
                                    <span>{item.name}</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}
