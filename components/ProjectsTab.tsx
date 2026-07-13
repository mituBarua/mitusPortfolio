"use client";

import { useMemo, useState } from "react";
import { Accordion, AccordionItem } from "@/components/Accordion";
import { projects, techFilters } from "@/lib/projects";

export default function ProjectsTab() {
  const [activeTags, setActiveTags] = useState<string[]>(["react", "next", "ai"]);
  const [detailId, setDetailId] = useState<string | null>(null);

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const visible = useMemo(() => {
    if (activeTags.length === 0) return projects;
    return projects.filter((p) => p.tags.some((t) => activeTags.includes(t)));
  }, [activeTags]);

  const detail = projects.find((p) => p.id === detailId);

  if (detail) {
    return (
      <div>
        <button
          onClick={() => setDetailId(null)}
          className="text-textMid text-[13.5px] mb-6 hover:text-amberBright"
        >
          ← back to projects
        </button>

        <div
          className="h-[220px] rounded-lg mb-6 overflow-hidden flex items-center justify-center"
          style={!detail.img ? { background: detail.thumb } : undefined}
        >
          {detail.img && (
            <img
              src={detail.img}
              alt={detail.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <h2 className="text-2xl font-bold mb-1.5">{detail.title.split("// ")[1] || detail.title}</h2>
        <p className="text-textDim text-[13.5px] mb-5">{detail.subLabel}</p>

        <div className="flex gap-3 flex-wrap mb-7">
          <a
            href={detail.liveLink}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-[13.5px] px-4.5 py-2.5 rounded bg-amber text-[#100d0a] hover:bg-amberBright"
          >
            ↗ live-link
          </a>
          <a
            href={detail.githubLink}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-[13.5px] px-4.5 py-2.5 rounded border border-[#3a2f22] text-text hover:border-amber hover:text-amberBright"
          >
            ⌥ github
          </a>
        </div>

        <p className="text-amber text-[13px] mb-2.5">// what it does</p>
        <p className="text-textMid text-[14.5px] leading-relaxed max-w-[640px] mb-7">
          {detail.fullDesc}
        </p>

        <p className="text-amber text-[13px] mb-2.5">// features built</p>
        <ul className="max-w-[640px] mb-7 space-y-2">
          {detail.features.map((f) => (
            <li key={f} className="text-textMid text-sm leading-relaxed pl-5 relative">
              <span className="absolute left-0 text-amber">›</span>
              {f}
            </li>
          ))}
        </ul>

        <p className="text-amber text-[13px] mb-2.5">// tech used</p>
        <div className="flex flex-wrap gap-2.5">
          {detail.tech.map((t) => (
            <span key={t} className="border border-[#3a2f22] rounded-full px-3.5 py-1.5 text-[13px] text-textMid">
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-textMid mb-6">_projects</p>

      <Accordion>
        <AccordionItem label="filter-by-tech" defaultOpen>
          <div className="flex flex-col gap-3.5">
            {techFilters.map((f) => (
              <label key={f.tag} className="flex items-center gap-3 text-[15px] cursor-pointer">
                <input
                  type="checkbox"
                  className="hidden"
                  checked={activeTags.includes(f.tag)}
                  onChange={() => toggleTag(f.tag)}
                />
                <span
                  className={`w-[18px] h-[18px] border rounded flex items-center justify-center text-xs shrink-0 ${
                    activeTags.includes(f.tag)
                      ? "bg-amber border-amber text-[#100d0a]"
                      : "border-[#3a2f22]"
                  }`}
                >
                  {activeTags.includes(f.tag) && "✓"}
                </span>
                <span className="w-6 h-6 rounded bg-amber text-[#100d0a] text-[11px] font-bold flex items-center justify-center">
                  {f.badge}
                </span>
                {f.label}
              </label>
            ))}
          </div>
        </AccordionItem>
      </Accordion>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((p) => (
          <div key={p.id} className="rounded-lg overflow-hidden bg-[#0d0906]/55 flex flex-col">
            <p className="text-amberBright font-bold text-[13.5px] px-4 pt-4 mb-3">{p.title}</p>
            <div
              className="h-[140px] relative flex items-center justify-center overflow-hidden"
              style={!p.img ? { background: p.thumb } : undefined}
            >
              {p.img && (
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover object-top"
                />
              )}
              <span className="absolute top-3 right-3 w-6 h-6 rounded bg-amber text-[#100d0a] text-[11px] font-bold flex items-center justify-center">
                {p.badge}
              </span>
            </div>
            <div className="p-4 flex flex-col flex-1">
              <p className="text-textMid text-[13px] leading-relaxed mb-3.5 flex-1">{p.shortDesc}</p>
              <button
                onClick={() => setDetailId(p.id)}
                className="self-start bg-[#33281a] text-text text-[13px] px-4 py-2 rounded hover:bg-amber hover:text-[#100d0a]"
              >
                view-project
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
