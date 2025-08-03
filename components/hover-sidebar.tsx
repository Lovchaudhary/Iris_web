"use client"

import type * as React from "react"
import { Home, Timer, Camera, Activity, Shield } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

const navigationItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Live Count",
    url: "/live-count",
    icon: Activity,
  },
  {
    title: "Numberplate Recognition",
    url: "/numberplate-recognition",
    icon: Camera,
  },
  {
    title: "Adaptive Timer",
    url: "/adaptive-timer",
    icon: Timer,
  },
]

export function HoverSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <Sidebar
        {...props}
        className={`border-r border-gray-200 transition-all duration-300 ${isHovered ? "w-64" : "w-16"}`}
      >
        <SidebarHeader className={`transition-all duration-300 ${isHovered ? "p-6" : "p-4"}`}>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-violet-600 text-white">
              <Shield className="h-6 w-6" />
            </div>
            <div
              className={`flex flex-col transition-all duration-300 ${isHovered ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}`}
            >
              <span className="text-xl font-bold text-gray-900 whitespace-nowrap">IRIS</span>
              <span className="text-sm text-gray-500 whitespace-nowrap">Traffic Management</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.url}
                      className={`w-full gap-3 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 data-[active=true]:bg-purple-100 data-[active=true]:text-purple-600 transition-all duration-300 ${
                        isHovered ? "justify-start px-6" : "justify-center px-2"
                      }`}
                    >
                      <Link href={item.url} className="flex items-center gap-3">
                        <item.icon className="h-5 w-5 flex-shrink-0" />
                        <span
                          className={`transition-all duration-300 ${
                            isHovered ? "opacity-100" : "opacity-0 w-0 overflow-hidden"
                          } whitespace-nowrap`}
                        >
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
    </div>
  )
}
