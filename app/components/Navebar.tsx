import React from "react";
import Image from "next/image";
import NotificationIcon from "./NotificationIcon";
import { Globe } from "lucide-react";

const Navebar = () => {
  return (
    <div className="flex items-center justify-end p-4 h-14 bg-white">
      <div className="flex items-center gap-5 justify-end">
        {/* Notification Icon */}
        <div className="w-7 h-7 flex items-center justify-center cursor-pointer">
          <NotificationIcon />
        </div>
        {/* Language Icon */}
        <div className="cursor-pointer">
          <Globe size={20} />
        </div>
        {/* User Image */}
        <Image
          src="/img.png"
          alt="Profile"
          width={40}
          height={40}
          className="rounded-full"
        />

        {/* Name */}
        <div className="flex flex-col text-left">
          <span className="text-sm font-medium">John Doe</span>
          <span className="text-xs text-gray-500">Admin</span>
        </div>
      </div>
    </div>
  );
};

export default Navebar;
