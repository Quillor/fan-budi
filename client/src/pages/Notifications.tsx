import { useState } from "react";
import { useLocation } from "wouter";
import { DesktopNav } from "@/components/DesktopNav";
import { MobileNavigationSection } from "@/pages/sections/MobileNavigationSection";
import { notifications, Notification } from "@/data/notificationsData";

const typeIcon: Record<Notification["type"], { icon: string; color: string }> = {
  follow:  { icon: "fa-solid fa-user-plus",  color: "text-blue-500"   },
  like:    { icon: "fa-solid fa-heart",       color: "text-red-500"    },
  comment: { icon: "fa-solid fa-comment",     color: "text-green-500"  },
  mention: { icon: "fa-solid fa-at",          color: "text-purple-500" },
  nation:  { icon: "fa-solid fa-flag",        color: "text-red-600"    },
  game:    { icon: "fa-solid fa-trophy",      color: "text-amber-500"  },
  system:  { icon: "fa-solid fa-bell",        color: "text-neutral-500"},
};

function NotifItem({ n, onNavigate }: { n: Notification; onNavigate: (href: string) => void }) {
  const { icon, color } = typeIcon[n.type];
  return (
    <button
      onClick={() => onNavigate(n.link)}
      className={`w-full flex items-start gap-3 px-4 py-3 border-b border-neutral-100 hover:bg-neutral-50 transition-colors text-left ${!n.read ? "bg-red-50/40" : ""}`}
    >
      {/* Avatar + type badge */}
      <div className="relative flex-shrink-0">
        <img
          src={n.avatar}
          alt={n.name}
          className="w-10 h-10 rounded-full object-cover bg-neutral-100"
          onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${n.id}`; }}
        />
        <span className={`absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-sm`}>
          <i className={`${icon} ${color} text-[9px]`} />
        </span>
      </div>
      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className={`text-[13px] leading-snug ${!n.read ? "font-medium text-neutral-900" : "text-neutral-700"}`}>
          {n.text}
        </p>
        <p className="text-[11px] text-neutral-400 mt-0.5">{n.time} ago</p>
      </div>
      {/* Unread dot */}
      {!n.read && <span className="w-2 h-2 rounded-full bg-red-600 flex-shrink-0 mt-1.5" />}
    </button>
  );
}

function NotifList({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <div className="flex flex-col">
      {/* Unread section */}
      <div className="px-4 py-2 bg-neutral-50 border-b border-neutral-200">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">Unread</span>
      </div>
      {notifications.filter((n) => !n.read).map((n) => (
        <NotifItem key={n.id} n={n} onNavigate={onNavigate} />
      ))}

      {/* Earlier section */}
      <div className="px-4 py-2 bg-neutral-50 border-b border-neutral-200">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">Earlier</span>
      </div>
      {notifications.filter((n) => n.read).map((n) => (
        <NotifItem key={n.id} n={n} onNavigate={onNavigate} />
      ))}
    </div>
  );
}

export function Notifications(): JSX.Element {
  const [, navigate] = useLocation();

  return (
    <>
      {/* ─── MOBILE ─── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white pb-[56px]">
        {/* Sticky header */}
        <div className="sticky top-0 z-40 bg-white border-b border-neutral-200 flex items-center justify-between px-4 h-12">
          <button
            onClick={() => window.history.back()}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
          >
            <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800" />
          </button>
          <span className="text-[15px] font-bold text-neutral-950">Notifications</span>
          <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors">
            <i className="fa-solid fa-sliders text-[13px] text-neutral-600" />
          </button>
        </div>
        <NotifList onNavigate={navigate} />
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* ─── DESKTOP: "See all" notifications in center column, blank sidebars ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white">
          <DesktopNav />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white min-h-0">
            {/* Left blank */}
            <div className="w-[356px] flex-shrink-0 border-r border-neutral-200" />
            {/* Center — notifications */}
            <div className="flex-1 min-w-0 overflow-y-auto">
              <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 flex items-center justify-between px-4 h-12">
                <button
                  onClick={() => window.history.back()}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
                >
                  <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800" />
                </button>
                <span className="text-[14px] font-bold text-neutral-950">All Notifications</span>
                <div className="w-8" />
              </div>
              <div className="max-w-[696px] mx-auto">
                <NotifList onNavigate={navigate} />
              </div>
            </div>
            {/* Right blank */}
            <div className="w-[356px] flex-shrink-0 border-l border-neutral-200" />
          </div>
        </div>
      </div>
    </>
  );
}
