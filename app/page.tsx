"use client";

import { useState } from "react";
import HelloTab from "@/components/HelloTab";
import AboutTab from "@/components/AboutTab";
import ProjectsTab from "@/components/ProjectsTab";
import ContactTab from "@/components/ContactTab";
import Footer from "@/components/Footer";

type TabKey = "hello" | "about" | "projects" | "contact";

const TABS: { key: TabKey; label: string }[] = [
  { key: "hello", label: "_hello" },
  { key: "about", label: "_about-me" },
  { key: "projects", label: "_projects" },
  { key: "contact", label: "_contact-me" },
];

export default function Home() {
  const [active, setActive] = useState<TabKey>("hello");

  return (
    <div className="crt-scanlines relative w-full max-w-[1180px] border border-panelBorder bg-panel rounded overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-panelBorder bg-[#140f0b] overflow-x-auto">
        <div className="px-6 py-4 text-sm text-textMid select-none whitespace-nowrap">
          Mitu-Barua
        </div>
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`px-6 py-4 text-sm whitespace-nowrap border-b-2 transition-colors ${
              active === t.key
                ? "text-amberBright border-amber [text-shadow:0_0_12px_rgba(240,164,76,0.35)]"
                : "text-textDim border-transparent hover:text-textMid"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[560px] p-7 md:p-12">
        {active === "hello" && <HelloTab onUnlock={() => setActive("about")} />}
        {active === "about" && <AboutTab />}
        {active === "projects" && <ProjectsTab />}
        {active === "contact" && <ContactTab />}
      </div>

      <Footer showHandle={active === "hello"} />
    </div>
  );
}
