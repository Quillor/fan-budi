import { useState } from "react";

// Navigation item data
const navItems = [
  {
    id: "home",
    label: "Home",
    iconSrc: "/figmaAssets/pixel-color-override-hack-8.svg",
    iconWidth: "w-4",
    iconHeight: "h-4",
    iconOffsetTop: "top-[calc(50.00%_-_8px)]",
    iconOffsetLeft: "left-[calc(50.00%_-_8px)]",
    isActive: true,
    hasNotification: false,
    isCenter: false,
    labelOffsetLeft: "left-[calc(50.00%_-_14px)]",
    iconContainerSize: "w-[16.25px] h-[16.25px]",
    iconBg: "bg-[#ffffff00]",
    iconRounded: "rounded-lg",
  },
  {
    id: "play",
    label: "Play",
    iconSrc: "/figmaAssets/pixel-color-override-hack-3.svg",
    iconWidth: "w-[13px]",
    iconHeight: "h-3.5",
    iconOffsetTop: "top-[calc(50.00%_-_7px)]",
    iconOffsetLeft: "left-[calc(50.00%_-_6px)]",
    isActive: false,
    hasNotification: false,
    isCenter: false,
    labelOffsetLeft: "left-[calc(50.00%_-_8px)]",
    iconContainerSize: "w-[16.25px] h-[16.25px]",
    iconBg: "bg-[#ffffff00]",
    iconRounded: "rounded-lg",
  },
  {
    id: "center",
    label: "",
    iconSrc: "/figmaAssets/pixel-color-override-hack-1.svg",
    iconWidth: "w-3.5",
    iconHeight: "h-3.5",
    iconOffsetTop: "top-[calc(50.00%_-_7px)]",
    iconOffsetLeft: "left-[calc(50.00%_-_7px)]",
    isActive: false,
    hasNotification: false,
    isCenter: true,
    labelOffsetLeft: "left-[50.00%]",
    iconContainerSize: "w-[16.25px] h-[16.25px]",
    iconBg: "bg-[#ffffff1a]",
    iconRounded: "rounded-full",
  },
  {
    id: "games",
    label: "Games",
    iconSrc: "/figmaAssets/pixel-color-override-hack.svg",
    iconWidth: "w-5",
    iconHeight: "h-3.5",
    iconOffsetTop: "top-[calc(50.00%_-_7px)]",
    iconOffsetLeft: "left-[calc(50.00%_-_10px)]",
    isActive: false,
    hasNotification: true,
    isCenter: false,
    labelOffsetLeft: "left-[calc(50.00%_-_13px)]",
    iconContainerSize: "w-[16.25px] h-[16.25px]",
    iconBg: "bg-[#ffffff00]",
    iconRounded: "rounded-lg",
  },
  {
    id: "nations",
    label: "Nations",
    iconSrc: "/figmaAssets/pixel-color-override-hack-2.svg",
    iconWidth: "w-[18px]",
    iconHeight: "h-4",
    iconOffsetTop: "top-[calc(50.00%_-_8px)]",
    iconOffsetLeft: "left-[calc(50.00%_-_9px)]",
    isActive: false,
    hasNotification: false,
    isCenter: false,
    labelOffsetLeft: "left-[calc(50.00%_-_14px)]",
    iconContainerSize: "w-[16.25px] h-[16.25px]",
    iconBg: "bg-[#ffffff00]",
    iconRounded: "rounded-lg",
  },
];

export const MobileNavigationSection = (): JSX.Element => {
  const [activeItem, setActiveItem] = useState("home");

  return (
    <nav className="w-full flex items-center justify-center bg-black">
      <div className="flex w-full max-w-[375px] h-14 items-center justify-between px-4 py-2 bg-black">
        {navItems.map((item) => {
          const isActive = activeItem === item.id;

          if (item.isCenter) {
            return (
              <button
                key={item.id}
                className="inline-flex items-center gap-2.5 relative flex-[0_0_auto] bg-transparent border-none cursor-pointer"
                onClick={() => setActiveItem(item.id)}
                aria-label="Center action"
              >
                <div className="relative w-10 h-10">
                  <div
                    className={`top-[calc(50.00%_-_22px)] left-[calc(50.00%_-_20px)] ${item.iconBg} ${item.iconRounded} flex w-10 h-10 items-center justify-center p-2.5 absolute overflow-hidden`}
                  >
                    <div className={`relative ${item.iconContainerSize}`}>
                      <img
                        className={`absolute ${item.iconOffsetTop} ${item.iconOffsetLeft} ${item.iconWidth} ${item.iconHeight}`}
                        alt="Pixel color override"
                        src={item.iconSrc}
                      />
                    </div>
                  </div>
                  <div
                    className={`absolute ${item.labelOffsetLeft} bottom-px h-2.5 flex items-center justify-center font-micro-regular font-[number:var(--micro-regular-font-weight)] text-white text-[length:var(--micro-regular-font-size)] text-center tracking-[var(--micro-regular-letter-spacing)] leading-[var(--micro-regular-line-height)] [font-style:var(--micro-regular-font-style)]`}
                  >
                    {item.label}
                  </div>
                </div>
              </button>
            );
          }

          if (item.isActive || isActive) {
            return (
              <button
                key={item.id}
                className="relative bg-transparent border-none cursor-pointer p-0"
                onClick={() => setActiveItem(item.id)}
                aria-label={item.label}
              >
                <div
                  className={`relative w-[46px] h-[46px] mt-[-3.00px] mb-[-3.00px] ${item.id === "home" ? "ml-[-3.00px]" : ""} border-b-[3px] border-solid border-red-400`}
                >
                  <div
                    className={`top-[calc(50.00%_-_25px)] left-[calc(50.00%_-_23px)] ${item.iconBg} ${item.iconRounded} flex w-10 h-10 items-center justify-center p-2.5 absolute overflow-hidden`}
                  >
                    <div className={`relative ${item.iconContainerSize}`}>
                      <img
                        className={`absolute ${item.iconOffsetTop} ${item.iconOffsetLeft} ${item.iconWidth} ${item.iconHeight}`}
                        alt="Pixel color override"
                        src={item.iconSrc}
                      />
                    </div>
                  </div>
                  <div
                    className={`absolute ${item.labelOffsetLeft} bottom-[7px] h-2.5 flex items-center justify-center font-micro-bold font-[number:var(--micro-bold-font-weight)] text-white text-[length:var(--micro-bold-font-size)] text-center tracking-[var(--micro-bold-letter-spacing)] leading-[var(--micro-bold-line-height)] [font-style:var(--micro-bold-font-style)]`}
                  >
                    {item.label}
                  </div>
                </div>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              className="relative w-10 h-10 bg-transparent border-none cursor-pointer p-0"
              onClick={() => setActiveItem(item.id)}
              aria-label={item.label}
            >
              <div
                className={`top-[calc(50.00%_-_22px)] left-[calc(50.00%_-_20px)] ${item.iconBg} ${item.iconRounded} flex w-10 h-10 items-center justify-center p-2.5 absolute overflow-hidden`}
              >
                <div className={`relative ${item.iconContainerSize}`}>
                  <img
                    className={`absolute ${item.iconOffsetTop} ${item.iconOffsetLeft} ${item.iconWidth} ${item.iconHeight}`}
                    alt="Pixel color override"
                    src={item.iconSrc}
                  />
                </div>
              </div>

              {/* Notification dot for Games */}
              {item.hasNotification && (
                <div className="flex flex-col w-3 h-3 items-center justify-center absolute top-px right-px">
                  <div className="w-2 h-2 [font-family:'Font_Awesome_7_Pro-Solid',Helvetica] text-red-400 text-[8px] leading-[8px] whitespace-nowrap relative flex items-center justify-center font-normal text-center tracking-[0]">
                    circle
                  </div>
                </div>
              )}

              <div
                className={`absolute ${item.labelOffsetLeft} bottom-px h-2.5 flex items-center justify-center font-micro-regular font-[number:var(--micro-regular-font-weight)] text-white text-[length:var(--micro-regular-font-size)] text-center tracking-[var(--micro-regular-letter-spacing)] leading-[var(--micro-regular-line-height)] [font-style:var(--micro-regular-font-style)]`}
              >
                {item.label}
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
