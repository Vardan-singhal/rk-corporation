import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Folder,
  Package,
  Newspaper,
  Image,
  Briefcase,
  Users,
  PanelBottom,
  Phone,
  Menu as MenuIcon,
  Inbox,
  FileText
} from "lucide-react";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/categories", label: "Categories", icon: Folder },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/navbar", label: "Navbar", icon: MenuIcon },
  { to: "/admin/blogs", label: "Blogs", icon: Newspaper },
  { to: "/admin/gallery", label: "Gallery", icon: Image },
  { to: "/admin/career", label: "Career", icon: Briefcase },
  { to: "/admin/applications", label: "Applications", icon: FileText },
  { to: "/admin/team", label: "Team", icon: Users },
  { to: "/admin/footer", label: "Footer", icon: PanelBottom },
  { to: "/admin/contact", label: "Contact", icon: Phone },
  { to: "/admin/enquiries", label: "Enquiries", icon: Inbox },
];

const Sidebar = ({ open }) => {
  return (
    <aside
      className={`bg-[#02112B] text-white h-screen sticky top-0 flex flex-col transition-all duration-200 ${
        open ? "w-64" : "w-16"
      }`}
    >
      <div className="h-16 flex items-center justify-center border-b border-white/10 font-semibold">
        {open ? "RK Admin" : "RK"}
      </div>
      <nav className="flex-1 overflow-y-auto py-4 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md text-sm transition ${
                isActive ? "bg-[#2457AA] text-white" : "text-gray-300 hover:bg-white/10"
              }`
            }
          >
            <Icon size={18} />
            {open && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;