import { Home, Layers, Users, ChefHat, ClipboardList } from "lucide-react";

export const SIDEBAR_LINKS = [
  {
    label: "Dashboard",
    icon: Home,
    path: "", // base dashboard
    permissions: ["dashboard:view"],
  },
  {
    label: "Categories",
    icon: Layers,
    path: "/categories",
    permissions: ["categories:view", "categories:manage"],
  },
  {
    label: "Users",
    icon: Users,
    path: "/users",
    permissions: ["users:view"],
  },
  {
    label: "Orders",
    icon: ClipboardList,
    path: "/orders",
    permissions: ["orders:view"],
  },
  {
    label: "Kitchen",
    icon: ChefHat,
    path: "/kitchen",
    permissions: ["kitchen:view"],
  },
];
