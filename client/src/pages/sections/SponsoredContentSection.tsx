import { CheckCircleIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const SponsoredContentSection = (): JSX.Element => {
  return (
    <Card className="flex flex-col items-start py-2 px-0 self-stretch w-full bg-white rounded-lg border border-solid border-neutral-200 shadow-shadow-sm overflow-hidden">
      <CardContent className="flex flex-col items-start w-full p-0">
        {/* Header: Avatar, Brand Name, Timestamp */}
        <div className="flex flex-col items-start self-stretch w-full">
          <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
            {/* Brand Avatar */}
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarImage
                src="/figmaAssets/image-34.svg"
                alt="Invisalign logo"
                className="object-cover"
              />
              <AvatarFallback className="text-xs">IN</AvatarFallback>
            </Avatar>

            {/* Brand Info */}
            <div className="flex flex-col items-start justify-center gap-1 flex-1">
              {/* Brand Name Row */}
              <div className="flex items-center justify-between self-stretch w-full">
                {/* Brand Name + Verified */}
                <div className="inline-flex items-center gap-0.5">
                  <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                    Invisalign
                  </span>
                  <CheckCircleIcon className="w-3 h-3 text-neutral-600" />
                </div>

                {/* Timestamp */}
                <div className="inline-flex items-center justify-center gap-1">
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    1hr
                  </span>
                </div>
              </div>

              {/* Sponsored Badge */}
              <div className="inline-flex items-start gap-1">
                <Badge
                  variant="secondary"
                  className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 rounded-lg text-neutral-900 font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap border-0 hover:bg-neutral-100"
                >
                  Sponsored
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Description Text */}
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 self-stretch w-full">
          <div className="flex items-start px-4 py-0 self-stretch w-full">
            <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              Big smiles for big moments. Invisalign is proud to support hockey
              fans who want confidence that shows—on game day and every day.
            </p>
          </div>
        </div>

        {/* Media Photo */}
        <div
          className="h-[375px] bg-[url(/figmaAssets/media---photo.png)] bg-cover bg-[50%_50%] self-stretch w-full"
          role="img"
          aria-label="Invisalign sponsored photo"
        />

        {/* CTA Button */}
        <div className="pt-2 pb-0 px-1.5 flex items-start self-stretch w-full">
          <Button
            variant="outline"
            className="rounded-full flex min-h-9 h-auto items-center justify-center gap-2 px-4 py-[7.5px] flex-1 bg-[#ffffff1a] border border-solid border-neutral-300 shadow-shadow-sm font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] text-center tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)] hover:bg-neutral-50"
          >
            Get your best smile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
