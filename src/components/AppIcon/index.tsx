import { useEffect, useRef } from "react";
import { createElement, icons } from "lucide";

import type { IconName } from "../../types/trade";

import "./styles.css";

interface AppIconProps {
  name?: IconName;
  size?: number;
}

export default function AppIcon({
  name,
  size = 18,
}: AppIconProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const definition =
      name && Object.hasOwn(icons, name)
        ? icons[name]
        : icons.Package;

    const svg = createElement(definition, {
      width: size,
      height: size,
      "stroke-width": 2,
      "aria-hidden": "true",
    });

    container.replaceChildren(svg);

    return () => {
      container.replaceChildren();
    };
  }, [name, size]);

  return (
    <span
      ref={containerRef}
      className="app-icon"
      aria-hidden="true"
    />
  );
}