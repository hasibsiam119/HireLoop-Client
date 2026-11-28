import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { SiteNavbar } from "@/components/site-navbar"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { ToastContainer } from "react-toastify";

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-screen bg-[#010103] text-neutral-100">
        <ThemeProvider>
          <SiteNavbar />
          {children}
        </ThemeProvider>
        <ToastContainer />
      </body>
    </html>
  )
}
