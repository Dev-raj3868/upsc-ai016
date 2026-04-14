import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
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
  Mic,
  LogOut,
  Brain,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

const menuItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Study Planner", url: "/dashboard/planner", icon: BookOpen },
  { title: "Answer Evaluator", url: "/dashboard/evaluator", icon: Sparkles },
  { title: "Interview Prep", url: "/dashboard/interview-prep", icon: Mic },
  { title: "Smart Study", url: "/dashboard/smart-study", icon: Brain },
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
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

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
      <SidebarFooter className="p-2">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-muted-foreground hover:text-destructive"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          {!collapsed && <span>Logout</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
