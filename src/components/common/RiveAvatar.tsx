"use client";

import { useRive, Layout, Fit, Alignment } from "@rive-app/react-canvas";

export default function RiveAvatar() {
  const { RiveComponent } = useRive({
    src: "/animations/portfolio-avatar.riv",
    artboard: "PortfolioAvatar",
    stateMachines: "AvatarSM",
    autoplay: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.BottomCenter,
    }),
  });

  return (
    <div
      className="relative aspect-square w-full overflow-hidden rounded-full cursor-pointer select-none"
      aria-label="Interactive animated avatar"
    >
      <RiveComponent className="h-full w-full" />
    </div>
  );
}
