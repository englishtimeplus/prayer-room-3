"use client";

import * as React from "react";
import {
  type LucideIcon,
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/sidebar/nav-main";
import { NavProjects } from "@/components/sidebar/nav-projects";
import { NavUser } from "@/components/sidebar/nav-user";
import { TeamSwitcher } from "@/components/sidebar/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import menuData from "@/app/(faq)/faq/menu.json";

// TypeScript interfaces for menu data
interface MenuUser {
  name: string;
  email: string;
  avatar: string;
}

interface MenuTeam {
  name: string;
  logo: string;
  plan: string;
}

interface MenuNavItem {
  title: string;
  url?: string;
  icon?: string;
  isActive?: boolean;
  items?: MenuNavItem[];
}

interface MenuProject {
  name: string;
  url: string;
  icon: string;
}

interface MenuData {
  user: MenuUser;
  teams: MenuTeam[];
  navMain: MenuNavItem[];
  projects: MenuProject[];
}

interface ProcessedTeam {
  name: string;
  logo: LucideIcon;
  plan: string;
}

interface ProcessedNavItem {
  title: string;
  url?: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: ProcessedNavItem[];
}

interface ProcessedProject {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface ProcessedMenuData {
  user: MenuUser;
  teams: ProcessedTeam[];
  navMain: ProcessedNavItem[];
  projects: ProcessedProject[];
}

// Icon mapping for dynamic icon resolution
const iconMap: Record<string, LucideIcon> = {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
};

// Process menu data to resolve icon references
const processMenuData = (data: MenuData): ProcessedMenuData => {
  const processTeams = (teams: MenuTeam[]): ProcessedTeam[] => {
    return teams.map((team) => ({
      ...team,
      logo: iconMap[team.logo] ?? GalleryVerticalEnd,
    }));
  };

  const processNavMain = (navItems: MenuNavItem[]): ProcessedNavItem[] => {
    return navItems.map((item) => ({
      ...item,
      icon: item.icon ? iconMap[item.icon] : undefined,
      items: item.items ? processNavMain(item.items) : undefined,
    }));
  };

  const processProjects = (projects: MenuProject[]): ProcessedProject[] => {
    return projects.map((project) => ({
      ...project,
      icon: iconMap[project.icon] ?? Frame,
    }));
  };

  return {
    ...data,
    teams: processTeams(data.teams),
    navMain: processNavMain(data.navMain),
    projects: processProjects(data.projects),
  };
};

const data = processMenuData(menuData as MenuData);

type NavMainItem = {
  title: string;
  url?: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: NavMainItem[];
};

export function AppSidebar({
  navMain,
  ...props
}: { navMain?: NavMainItem[] } & React.ComponentProps<typeof Sidebar>) {
  const navItems = navMain ?? data.navMain;

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
