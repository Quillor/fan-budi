export const FeedTitleSection = (): JSX.Element => {
  return (
    <div className="flex items-center justify-between gap-2.5 px-4 py-0 self-stretch w-full">
      {/* Section title */}
      <span className="font-heading-3 font-[number:var(--heading-3-font-weight)] text-red-600 text-[length:var(--heading-3-font-size)] tracking-[var(--heading-3-letter-spacing)] leading-[var(--heading-3-line-height)] [font-style:var(--heading-3-font-style)]">
        NATION FEED
      </span>

      {/* See all link */}
      <span className="font-body-regular font-[number:var(--body-regular-font-weight)] text-red-500 text-[length:var(--body-regular-font-size)] text-right tracking-[var(--body-regular-letter-spacing)] leading-[var(--body-regular-line-height)] [font-style:var(--body-regular-font-style)] cursor-pointer">
        SEE ALL
      </span>
    </div>
  );
};
