import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";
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
import {
  LayoutDashboard,
  BookOpen,
  Sparkles,
  Newspaper,
  ClipboardCheck,
  MessageCircle,
  TrendingUp,
  Settings,
  Trophy,
  BarChart3,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";

const menuItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Study Planner", url: "/dashboard/planner", icon: BookOpen },
  { title: "Answer Evaluator", url: "/dashboard/evaluator", icon: Sparkles },
  { title: "Current Affairs", url: "/dashboard/current-affairs", icon: Newspaper },
  { title: "Mock Tests", url: "/dashboard/mock-tests", icon: ClipboardCheck },
  { title: "Doubt Solver", url: "/dashboard/doubts", icon: MessageCircle },
  { title: "Progress", url: "/dashboard/progress", icon: TrendingUp },
  { title: "Leaderboard", url: "/dashboard/leaderboard", icon: Trophy },
  { title: "Weekly Report", url: "/dashboard/weekly-report", icon: BarChart3 },
  { title: "Settings", url: "/dashboard/settings", icon: Settings },
];

export function DashboardSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <div className="p-4">
          <Link to="/dashboard">
            <img src={logo} alt="Civitas AI" className={collapsed ? "h-10" : "h-14"} />
          </Link>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/dashboard"}
                      className="hover:bg-muted/50"
                      activeClassName="bg-primary/10 text-primary font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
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
