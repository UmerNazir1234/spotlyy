import { role } from "../lib/data";
import Link from "next/link";
import {
  Home,
  Compass,
  Wallet,
  Send,
  MessageCircle,
  Settings,
  LogOut,
  LayoutDashboard,
  ShoppingBag,
  Users,
  HandCoins,
} from "lucide-react";

const menuItems = [
  {
    title: "USER MENU",
    items: [
      {
        icon: Compass,
        label: "Discover",
        href: "/discover",
        visible: ["user", "influencer"],
      },
      {
        icon: Wallet,
        label: "Wallet",
        href: "/wallet",
        visible: ["user"],
      },
      {
        icon: Send,
        label: "Request",
        href: "/request",
        visible: ["user"],
      },
      {
        icon: MessageCircle,
        label: "Message",
        href: "/messages",
        visible: ["user", "influencer"],
      },
      {
        icon: Settings,
        label: "Setting",
        href: "/settings",
        visible: ["user", "influencer"],
      },
      {
        icon: LogOut,
        label: "Logout",
        href: "/logout",
        visible: ["user", "influencer"],
      },
    ],
  },

  {
    title: "INFLUENCER MENU",
    items: [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        href: "/influencer",
        visible: ["influencer"],
      },
      {
        icon: Compass,
        label: "Discover",
        href: "/discover",
        visible: ["user", "influencer"],
      },
      {
        icon: HandCoins,
        label: "Earning",
        href: "/earning",
        visible: ["influencer"],
      },
      {
        icon: ShoppingBag,
        label: "Orders / Requests",
        href: "/requests",
        visible: ["influencer"],
      },
      {
        icon: Users,
        label: "My Collabs",
        href: "/collabs",
        visible: ["influencer"],
      },
      {
        icon: MessageCircle,
        label: "Message",
        href: "/messages",
        visible: ["user", "influencer"],
      },
      {
        icon: Settings,
        label: "Setting",
        href: "/settings",
        visible: ["user", "influencer"],
      },
      {
        icon: LogOut,
        label: "Logout",
        href: "/logout",
        visible: ["user", "influencer"],
      },
    ],
  },
];

const Menu = () => {
  return (
    <div className="mt-4 text-sm">
      {menuItems.map((section) => (
        <div className="flex flex-col gap-2" key={section.title}>
          <span className="hidden lg:block text-gray-400 font-light my-4">
            {section.title}
          </span>

          {section.items.map((item) => {
            const Icon = item.icon;

            if (item.visible.includes(role)) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 py-2 px-2 rounded-md text-gray-600 hover:bg-gray-200"
                >
                  <Icon size={20} />
                  <span className="hidden lg:block">{item.label}</span>
                </Link>
              );
            }
          })}
        </div>
      ))}
    </div>
  );
};

export default Menu;