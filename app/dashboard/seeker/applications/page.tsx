import type { Metadata } from "next"

import { ApplicationsView, type ApplicationListItem } from "./applications-view"
import { getapplications } from "@/lib/actions/applications"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export const metadata: Metadata = {
  title: "My Applications | Hireloop",
  description:
    "Track your job applications and interview progress in real-time.",
}







/**
 * Temporary data so the page can be built before the applications endpoint is
 * wired up. Replace this with the seeker's applications loaded from the API.
 */


const SeekerApplicationsPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    const applications = await getapplications(`applicantId=${session?.user.id}`)
  return <ApplicationsView applications={applications} />
}

export default SeekerApplicationsPage
