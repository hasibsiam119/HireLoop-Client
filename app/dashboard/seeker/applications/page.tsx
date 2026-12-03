import type { Metadata } from "next"

import { ApplicationsView, type ApplicationListItem } from "./applications-view"

export const metadata: Metadata = {
  title: "My Applications | Hireloop",
  description:
    "Track your job applications and interview progress in real-time.",
}

const demoApplicant = {
  userId: "demo-seeker",
  userName: "Seeker Portal",
  email: "seeker@hireloop.dev",
}

const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString()

const daysAgo = (days: number) => hoursAgo(days * 24)

/**
 * Temporary data so the page can be built before the applications endpoint is
 * wired up. Replace this with the seeker's applications loaded from the API.
 */
const demoApplications: ApplicationListItem[] = [
  {
    ...demoApplicant,
    jobId: "demo-stark-frontend",
    jobTitle: "Senior Frontend Engineer",
    companyName: "Stark Industries",
    jobType: "Full-time",
    remote: true,
    location: "New York, NY",
    status: "Applied",
    appliedAt: hoursAgo(2),
  },
  {
    ...demoApplicant,
    jobId: "demo-cyberdyne-designer",
    jobTitle: "Product Designer",
    companyName: "Cyberdyne Systems",
    jobType: "Contract",
    remote: false,
    location: "Austin, TX",
    status: "Under Review",
    appliedAt: daysAgo(1),
  },
  {
    ...demoApplicant,
    jobId: "demo-wayne-data-scientist",
    jobTitle: "Lead Data Scientist",
    companyName: "Wayne Enterprises",
    jobType: "Full-time",
    remote: false,
    location: "Gotham, NY",
    status: "Shortlisted",
    appliedAt: daysAgo(4),
  },
  {
    ...demoApplicant,
    jobId: "demo-oscorp-cloud-architect",
    jobTitle: "Cloud Architect",
    companyName: "Oscorp Tech",
    jobType: "Full-time",
    remote: true,
    location: "Remote",
    status: "Rejected",
    appliedAt: daysAgo(7),
  },
  {
    ...demoApplicant,
    jobId: "demo-initech-ai-engineer",
    jobTitle: "AI Research Engineer",
    companyName: "Initech Corp",
    jobType: "Full-time",
    remote: false,
    location: "San Francisco, CA",
    status: "Offered",
    appliedAt: daysAgo(14),
  },
  {
    ...demoApplicant,
    jobId: "demo-globex-backend",
    jobTitle: "Backend Engineer",
    companyName: "Globex Corporation",
    jobType: "Full-time",
    remote: true,
    location: "Remote",
    status: "Applied",
    appliedAt: daysAgo(3),
  },
  {
    ...demoApplicant,
    jobId: "demo-umbrella-ux-researcher",
    jobTitle: "UX Researcher",
    companyName: "Umbrella Labs",
    jobType: "Part-time",
    remote: true,
    location: "Remote",
    status: "Under Review",
    appliedAt: daysAgo(5),
  },
  {
    ...demoApplicant,
    jobId: "demo-soylent-devops",
    jobTitle: "DevOps Engineer",
    companyName: "Soylent Systems",
    jobType: "Full-time",
    remote: false,
    location: "Seattle, WA",
    status: "Shortlisted",
    appliedAt: daysAgo(10),
  },
  {
    ...demoApplicant,
    jobId: "demo-massive-mobile",
    jobTitle: "Mobile Developer",
    companyName: "Massive Dynamic",
    jobType: "Contract",
    remote: true,
    location: "Remote",
    status: "Applied",
    appliedAt: daysAgo(12),
  },
  {
    ...demoApplicant,
    jobId: "demo-vandelay-data-analyst",
    jobTitle: "Data Analyst",
    companyName: "Vandelay Industries",
    jobType: "Full-time",
    remote: false,
    location: "Boston, MA",
    status: "Rejected",
    appliedAt: daysAgo(16),
  },
  {
    ...demoApplicant,
    jobId: "demo-aperture-platform",
    jobTitle: "Platform Engineer",
    companyName: "Aperture Science",
    jobType: "Full-time",
    remote: true,
    location: "Remote",
    status: "Offered",
    appliedAt: daysAgo(21),
  },
  {
    ...demoApplicant,
    jobId: "demo-hooli-qa",
    jobTitle: "QA Engineer",
    companyName: "Hooli",
    jobType: "Part-time",
    remote: false,
    location: "Palo Alto, CA",
    status: "Shortlisted",
    appliedAt: daysAgo(25),
    archived: true,
  },
]

const SeekerApplicationsPage = () => {
  return <ApplicationsView applications={demoApplications} />
}

export default SeekerApplicationsPage
