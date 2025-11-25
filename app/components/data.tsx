import { CameraIcon, LayoutDashboardIcon, ListIcon } from "lucide-react";

export const baseUrl = "http://localhost:5142";

export const NavMenu = [
  {
    title: "Dashboard",
    url: "#",
    icon: LayoutDashboardIcon,
  },
  {
    title: "Lifecycle",
    url: "#",
    icon: ListIcon,
  },
  {
    title: "Capture",
    icon: CameraIcon,
    isActive: true,
    url: "#",
    items: [
      {
        title: "Active Proposals",
        url: "#",
      },
      {
        title: "Archived",
        url: "#",
      },
    ],
  },
];
export const User = {
  name: "user name",
  email: "m@example.com",
  avatar: "/avatars/shadcn.jpg",
};
