import { SearchIcon, UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

// Left side icon buttons data
const leftIcons = [
  {
    icon: <UserIcon className="w-4 h-4" />,
    alt: "Profile",
    src: "/figmaAssets/pixel-color-override-hack-5.svg",
  },
  {
    icon: <SearchIcon className="w-4 h-4" />,
    alt: "Search",
    src: "/figmaAssets/pixel-color-override-hack-4.svg",
  },
];

// Right side icon buttons data (with notification dots)
const rightIcons = [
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

export const AppHeaderSection = (): JSX.Element => {
  return (
    <header className="flex w-full justify-between px-4 py-0 items-center bg-white">
      {/* Left icon group: profile and search */}
      <div className="inline-flex items-center gap-0">
        {leftIcons.map((item, index) => (
          <Button
            key={`left-icon-${index}`}
            variant="ghost"
            size="icon"
            className="relative w-10 h-10 bg-transparent rounded-lg p-2.5 overflow-hidden"
            aria-label={item.alt}
          >
            <img
              className="w-4 h-4 object-contain"
              alt={item.alt}
              src={item.src}
            />
          </Button>
        ))}
      </div>

      {/* Center logo */}
      <div className="flex flex-col items-start p-[2.61px]">
        <img
          className="w-[84px] h-[17.82px]"
          alt="Fanbudi logo onwhite"
          src="/figmaAssets/fanbudi-logo-onwhite-1.svg"
        />
      </div>

      {/* Right icon group: messages and notifications, each with a red dot */}
      <div className="inline-flex items-center justify-end gap-0">
        {rightIcons.map((item, index) => (
          <div key={`right-icon-${index}`} className="relative w-10 h-10">
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 bg-transparent rounded-lg p-2.5 overflow-hidden"
              aria-label={item.alt}
            >
              <img
                className="w-4 h-4 object-contain"
                alt={item.alt}
                src={item.src}
              />
            </Button>
            {/* Red notification dot */}
            {item.hasNotification && (
              <span className="absolute top-px right-px w-2 h-2 rounded-full bg-red-600" />
            )}
          </div>
        ))}
      </div>
    </header>
  );
};
