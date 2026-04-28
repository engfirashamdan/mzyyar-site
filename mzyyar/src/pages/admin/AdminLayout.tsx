import { Link, NavLink, Outlet } from "react-router-dom";
import { LogOut, FileText, Briefcase, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const AdminLayout = () => {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-background-soft">
      <header className="border-b border-border bg-background">
        <div className="container-tight flex h-16 items-center justify-between">
          <Link to="/" className="font-display text-lg font-semibold text-navy">
            MZYYAR <span className="text-foreground-muted text-sm font-normal">Admin</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-sm text-foreground-muted">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut className="h-4 w-4" /> Sign out
            </Button>
          </div>
        </div>
        <nav className="container-tight flex gap-1 overflow-x-auto pb-2">
          {[
            { to: "/admin", label: "Posts", icon: FileText, end: true },
            { to: "/admin/jobs", label: "Jobs", icon: Briefcase },
            { to: "/admin/applications", label: "Applications", icon: Inbox },
          ].map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                cn(
                  "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive ? "bg-teal text-teal-foreground" : "text-foreground hover:bg-background-soft"
                )
              }
            >
              <l.icon className="h-4 w-4" />
              {l.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="container-tight py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;