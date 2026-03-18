import { SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const rightIcons = [
  {
    alt: "Profile",
    src: "/figmaAssets/pixel-color-override-hack-5.svg",
    hasNotification: false,
  },
  {
    alt: "Messages",
    src: "/figmaAssets/pixel-color-override-hack-6.svg",
    hasNotification: true,
  },
  {
    alt: "Notifications",
    src: "/figmaAssets/pixel-color-override-hack-7.svg",
    hasNotification: true,
  },
];

export function DesktopNav() {
  return (
    <header className="flex items-center w-full h-[72px] px-6 bg-white border-b border-neutral-200 gap-4">
      {/* Logo */}
      <div className="flex items-center flex-shrink-0">
        <img
          className="h-[22px] w-auto"
          alt="FanBudi logo"
          src="/figmaAssets/fanbudi-logo-onwhite-1.svg"
        />
      </div>

      {/* Search bar */}
      <div className="flex-1 max-w-md mx-auto">
        <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-neutral-100 border border-neutral-200">
          <SearchIcon className="w-4 h-4 text-neutral-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search FanBudi..."
            className="flex-1 bg-transparent text-sm text-neutral-700 placeholder-neutral-400 outline-none"
          />
        </div>
      </div>

      {/* Right icons */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {rightIcons.map((item, i) => (
          <div key={i} className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-full hover:bg-neutral-100"
              aria-label={item.alt}
            >
              <img
                className="w-5 h-5 object-contain"
                alt={item.alt}
                src={item.src}
              />
            </Button>
            {item.hasNotification && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-600 border border-white" />
            )}
          </div>
        ))}
      </div>
    </header>
  );
}
