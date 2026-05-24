"use client";

import * as React from "react";
import Image from "next/image";
import {
  Home,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/core/components/ui/sidebar";
import { NavUser } from "@/app/app/_components/nav-user";
import { useUser } from "@/core/lib/auth";
import { paths } from "@/core/config/paths";
import "@/features/landing/index.css";
import Link from "next/link";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const user = useUser();

  const getMenuItems = [{ title: "Dashboard", url: paths.app.root.getHref(), icon: Home }];

  const menuItems = getMenuItems;

  const data = React.useMemo(
    () => ({
      user: {
        name: user.data?.firstName + " " + user.data?.lastName,
        email: user.data?.email ?? "",
      },
      enterprise: {
        name: "Iris",
        logo: "/iris.svg",
        url: paths.home.getHref(),
      },
    }),
    [user.data?.firstName, user.data?.lastName, user.data?.email]
  );

  return (
    <Sidebar collapsible="icon" className="app-sidebar" {...props}>
      <SidebarHeader suppressHydrationWarning>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href={data.enterprise.url}>
                <Image
                  src={data.enterprise.logo}
                  alt="Iris Logo"
                  width={20}
                  height={20}
                  className="!size-5"
                />
                <span className="text-base font-semibold">
                  {data.enterprise.name}
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent suppressHydrationWarning>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton>
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter suppressHydrationWarning>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
