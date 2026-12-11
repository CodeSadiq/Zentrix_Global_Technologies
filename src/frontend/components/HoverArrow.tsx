import React from "react";

/** Animated arrow glyph that nudges right when its parent `.group` element is hovered. */
export function HoverArrow() {
  return (
    <span
      aria-hidden="true"
      className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
    >
      →
    </span>
  );
}
