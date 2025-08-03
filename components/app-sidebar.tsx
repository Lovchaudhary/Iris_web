"use client"

import type * as React from "react"
import { Home, Timer, Camera, Activity, Shield } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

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

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  return (
    <Sidebar
      {...props}
      collapsible="icon"
      className="border-r border-gray-200 group-data-[collapsible=icon]:w-16 transition-all duration-300 hover:w-64"
    >
      <SidebarHeader className="p-6 group-data-[collapsible=icon]:p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-violet-600 text-white">
            <Shield className="h-6 w-6" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-xl font-bold text-gray-900">IRIS</span>
            <span className="text-sm text-gray-500">Traffic Management</span>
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
                    tooltip={item.title}
                    className="w-full justify-start gap-3 px-6 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 data-[active=true]:bg-purple-100 data-[active=true]:text-purple-600 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2"
                  >
                    <Link href={item.url}>
                      <item.icon className="h-5 w-5" />
                      <span className="group-data-[collapsible=icon]:sr-only">{item.title}</span>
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
  )
}
