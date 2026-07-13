"use client";

import { useState } from "react";
import { Accordion, AccordionItem } from "@/components/Accordion";

// Set this in .env.local as NEXT_PUBLIC_FORMSPREE_ENDPOINT, e.g.
// NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";

export default function ContactTab() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const ready = name.trim() && email.trim() && message.trim();

  const submit = async () => {
    if (!ready) return;
    if (!FORMSPREE_ENDPOINT) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const data = new FormData();
      data.append("name", name);
      data.append("email", email);
      data.append("message", message);
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <p className="text-sm text-textMid mb-6">_contact-me</p>

      <Accordion>
        <AccordionItem label="contacts">
          <div className="text-sm text-textMid">✉ mitubarua766@email.com</div>
        </AccordionItem>
        <AccordionItem label="find-me-also-in">
          <a href="https://upwork.com/freelancers/mitubarua" target="_blank" rel="noopener" className="block text-textDim text-[15px] mb-3 hover:text-amberBright">
            ↗ Upwork
          </a>
          <a href="#" target="_blank" rel="noopener" className="block text-textDim text-[15px] mb-3 hover:text-amberBright">
            ↗ LinkedIn
          </a>
        </AccordionItem>
      </Accordion>

      <p className="text-sm text-textMid mt-7 mb-2">_name:</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full max-w-[480px] bg-[#0d0906] border border-[#2f2519] rounded-md text-text text-sm px-3.5 py-3 focus:border-amber"
      />

      <p className="text-sm text-textMid mt-5 mb-2">_email:</p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full max-w-[480px] bg-[#0d0906] border border-[#2f2519] rounded-md text-text text-sm px-3.5 py-3 focus:border-amber"
      />

      <p className="text-sm text-textMid mt-5 mb-2">_message</p>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="your message here..."
        className="w-full max-w-[480px] min-h-[130px] bg-[#0d0906] border border-[#2f2519] rounded-md text-text text-sm px-3.5 py-3 focus:border-amber resize-y"
      />

      <br />
      <button
        onClick={submit}
        disabled={!ready || status === "sending"}
        className={`mt-5 font-semibold text-sm px-6 py-3 rounded transition-colors ${
          ready
            ? "bg-amber text-[#1a1206] cursor-pointer hover:bg-amberBright"
            : "bg-[#33281a] text-textDim cursor-not-allowed"
        }`}
      >
        {status === "sending" ? "sending..." : "submit-message"}
      </button>

      {status === "sent" && (
        <p className="text-amberBright text-sm mt-4">
           message sent — I'll get back to you soon.
        </p>
      )}
      {status === "error" && (
        <p className="text-[#e2694b] text-[13px] mt-4">
           something went wrong — try again, or email me directly.
          {!FORMSPREE_ENDPOINT && " (NEXT_PUBLIC_FORMSPREE_ENDPOINT is not set — see README.)"}
        </p>
      )}
    </div>
  );
}
