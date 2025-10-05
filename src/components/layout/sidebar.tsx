import { NavLink } from "react-router-dom";
import { Home, Calendar, Users, MessageSquare, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/dashboard", icon: Home, label: "Dashboard" },
  { to: "/calendar", icon: Calendar, label: "Calendar" },
  { to: "/customers", icon: Users, label: "Customers" },
  { to: "/chat", icon: MessageSquare, label: "Chat" },
  { to: "/me", icon: User, label: "My Portal" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-background border-r p-4 flex flex-col">
      <h1 className="text-2xl font-bold mb-8">SalonSync</h1>
      <nav className="flex flex-col space-y-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              cn(
                "flex items-center p-2 rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                isActive && "bg-accent text-accent-foreground"
              )
            }
          >
            <link.icon className="w-5 h-5 mr-3" />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}