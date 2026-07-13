"use client";

import { useState, ReactNode } from "react";

export function Accordion({ children }: { children: ReactNode }) {
  return <div className="border-t border-panelBorder">{children}</div>;
}

export function AccordionItem({
  label,
  children,
  defaultOpen = false,
}: {
  label: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-panelBorder">
      <div
        onClick={() => setOpen((o) => !o)}
        className="bg-row hover:bg-rowHover px-5 py-4 flex items-center gap-3 cursor-pointer text-[15px] select-none"
      >
        <span
          className={`text-textDim text-[11px] inline-block transition-transform ${
            open ? "rotate-90 text-amber" : ""
          }`}
        >
          ▶
        </span>
        {label}
      </div>
      {open && <div className="px-5 pt-5 pb-6">{children}</div>}
    </div>
  );
}
