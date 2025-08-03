import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { HoverSidebar } from "@/components/hover-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "IRIS - Traffic Management System",
  description: "Intelligent traffic monitoring and management system",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SidebarProvider>
          <HoverSidebar />
          <SidebarInset className="flex-1">
            <main className="min-h-screen bg-gray-50">{children}</main>
          </SidebarInset>
        </SidebarProvider>
      </body>
    </html>
  )
}
