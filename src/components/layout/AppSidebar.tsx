import { 
  Calendar, 
  Users, 
  BookOpen, 
  MapPin, 
  Clock,
  BarChart3,
  Settings,
  GraduationCap
} from "lucide-react";
import { NavLink } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: BarChart3,
    description: "System overview"
  },
  {
    title: "Timetable",
    url: "/timetable",
    icon: Calendar,
    description: "View and manage schedules"
  },
  {
    title: "Courses",
    url: "/courses", 
    icon: BookOpen,
    description: "Course management"
  },
  {
    title: "Faculty",
    url: "/faculty",
    icon: Users,
    description: "Faculty management"
  },
  {
    title: "Students",
    url: "/students",
    icon: GraduationCap,
    description: "Student management"
  },
  {
    title: "Resources",
    url: "/resources",
    icon: MapPin,
    description: "Rooms and labs"
  },
];

const systemItems = [
  {
    title: "Schedule Generator",
    url: "/generator",
    icon: Clock,
    description: "Auto-generate timetables"
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
    description: "System configuration"
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  
  const getNavClassName = ({ isActive }: { isActive: boolean }) =>
    `transition-colors ${
      isActive 
        ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" 
        : "hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
    }`;

  return (
    <Sidebar className={isCollapsed ? "w-16" : "w-64"} collapsible="icon">
      <SidebarContent className="bg-sidebar">
        {/* Header */}
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-accent">
              <Calendar className="h-4 w-4 text-sidebar-accent-foreground" />
            </div>
            {!isCollapsed && (
              <div>
                <h2 className="font-semibold text-sidebar-foreground">
                  Academic Scheduler
                </h2>
                <p className="text-xs text-sidebar-foreground/70">
                  NEP 2020 Compliant
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70">
            Management
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={getNavClassName}>
                      <item.icon className="h-4 w-4" />
                      {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                          <span className="block">{item.title}</span>
                          <span className="text-xs opacity-70 block">
                            {item.description}
                          </span>
                        </div>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* System Tools */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70">
            System Tools
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {systemItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavClassName}>
                      <item.icon className="h-4 w-4" />
                      {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                          <span className="block">{item.title}</span>
                          <span className="text-xs opacity-70 block">
                            {item.description}
          </span>
                        </div>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}