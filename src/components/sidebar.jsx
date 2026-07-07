import { useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link, useLocation } from "react-router";
import {
  Home,
  User,
  Phone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const items = [
    { id: 1, href: "/", icon: <Home size={22} />, label: "Home" },
    { id: 2, href: "/about", icon: <User size={22} />, label: "About" },
    { id: 3, href: "/contact", icon: <Phone size={22} />, label: "Contact" },
  ];

  useGSAP(() => {
    // Animate sidebar in from the left side on mount
    gsap.fromTo(
      ".sidebar",
      { x: -300, opacity: 0 },
      {
        x: 16,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <aside
      className={`sidebar fixed top-20 mt-7 rounded-3xl left-0 h-[60vh] bg-gray-100 shadow-lg transition-all duration-300 z-40 border-r border-gray-300 ${
        collapsed ? "w-16" : "w-52"
      }`}
    >
      <button
        className="sidebar-toggle absolute -right-0.5 top-3 mr-2 rounded-full w-8 h-8 flex items-center justify-center shadow transition-transform hover:bg-gray-300 focus:outline-none"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        onClick={() => setCollapsed((prev) => !prev)}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <ChevronRight className="text-lg" />
        ) : (
          <ChevronLeft className="text-lg" />
        )}
      </button>
      <ul className="sidebar-list mt-12 flex flex-col gap-4 px-2">
        {items.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <li key={item.id}>
              <Link
                to={item.href}
                className={`sidebar-link flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-500 text-white font-semibold shadow"
                    : "hover:bg-blue-100 text-gray-800"
                }`}
                tabIndex={collapsed ? 1 : 0}
              >
                <span className="text-xl" aria-hidden="true">{item.icon}</span>
                {!collapsed && <span className="sidebar-label">{item.label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
      {!collapsed && (
        <footer className="absolute bottom-2 left-0 w-full text-center text-xs text-gray-400 select-none">
          &copy; {new Date().getFullYear()} MyApp
        </footer>
      )}
    </aside>
  );
};

export default Sidebar;