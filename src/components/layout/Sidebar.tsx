import { NavLink } from "react-router-dom";
import {
  PenLine,
  Calendar,
  Sparkles,
  Search,
  BookOpen,
  Settings,
} from "lucide-react";

const navItems = [
  { path: "/write", label: "Write", icon: PenLine },
  { path: "/calendar", label: "Calendar", icon: Calendar },
  { path: "/mirror", label: "Mirror", icon: Sparkles },
  { path: "/search", label: "Search", icon: Search },
  { path: "/letters", label: "Letters", icon: BookOpen },
];

export function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="sidebar-brand">
        <NavLink to="/" className="sidebar-logo" title="Home">
          O
        </NavLink>
      </div>
      <div className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "sidebar-link--active" : ""}`
            }
            title={item.label}
          >
            <item.icon />
          </NavLink>
        ))}
      </div>
      <div className="sidebar-bottom">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-link--active" : ""}`
          }
          title="Settings"
        >
          <Settings />
        </NavLink>
      </div>
    </nav>
  );
}
