"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import Icons from "./Icons";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Icons as IconsTypes } from "../lib/types";

interface NotificationItem {
  id: string;
  type: "in-progress" | "confirmed" | "delivered";
  title: string;
  message: string;
  timestamp: string;
  icon: IconsTypes;
}

const notifications: NotificationItem[] = [
  {
    id: "1",
    type: "in-progress",
    title: "In Progress",
    message:
      "Zoya Ahmed has accepted your request and is working on your shoutout.",
    timestamp: "01 day ago",
    icon: "list",
  },
  {
    id: "2",
    type: "confirmed",
    title: "Request Confirmed",
    message:
      "Your shoutout request to @ZoyaAhmed has been successfully placed.",
    timestamp: "01 day ago",
    icon: "credit-card",
  },
];

const lastWeekNotifications: NotificationItem[] = [
  {
    id: "3",
    type: "delivered",
    title: "Delivered",
    message: "Your birthday shoutout from Zoya Ahmed is here! Tap to watch 🎉",
    timestamp: "01 week ago",
    icon: "list",
  },
  {
    id: "4",
    type: "delivered",
    title: "Delivered",
    message: "Your birthday shoutout from Zoya Ahmed is here! Tap to watch 🎉",
    timestamp: "01 week ago",
    icon: "list",
  },
];

type props = {
  styles?: string;
};

const NotificationsList = ({ styles }: props) => {
  return (
    <>
      <div className={`${styles || ""}`}>
        {/* Recent Section */}
        <div className="py-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Recent</h3>
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div key={notification.id} className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <Icons icon={notification.icon} className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-gray-900">
                      {notification.title}
                    </h4>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-2">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-400">
                    {notification.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <hr className="border-gray-200 " />
        {/* Last Week Section */}
        <div className="py-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Last Week</h3>
          <div className="space-y-4">
            {lastWeekNotifications.map((notification) => (
              <div key={notification.id} className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <Icons icon={notification.icon} className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-gray-900">
                      {notification.title}
                    </h4>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-2">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-400">
                    {notification.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

const NotificationIcon = () => {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {isMobile ? (
        <>
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="cursor-pointericon-count-wrapper relative  w-9 h-9 flex items-center justify-center  p-1 rounded shadow-icons md:shadow-none"
              >
                <Icons icon="bell" className="w-6 h-6" />
                <span className="absolute -top-1 left-0 flex items-center justify-center p-0.5 text-[8px] text-white bg-red-500 rounded-full">
                  10+
                </span>
              </button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="flex items-center justify-start gap-2 pb-2 border-b">
                  <Icons icon="bell-empty" className="w-5 h-5" />
                  <span>Notifications</span>
                </SheetTitle>
                <NotificationsList styles="max-h-[90vh] overflow-y-auto" />
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </>
      ) : (
        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className="cursor-pointer icon-count-wrapper relative  w-9 h-9 flex items-center justify-center  p-1 rounded shadow-icons md:shadow-none"
            >
              <Icons icon="bell" className="w-6 h-6" />
              <span className="absolute -top-1 left-0 flex items-center justify-center p-0.5 text-[8px] text-white bg-red-500 rounded-full">
                10+
              </span>
            </button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center justify-start gap-2 pb-2 border-b">
                <Icons icon="bell-empty" className="w-5 h-5" />
                <span>Notifications</span>
              </DialogTitle>
              <NotificationsList styles="max-h-[460px] overflow-y-auto scrollbar-none" />
            </DialogHeader>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default NotificationIcon;
