import { Accordion, AccordionItem } from "@/components/Accordion";

export default function AboutTab() {
  return (
    <div>
      <p className="text-sm text-textMid mb-6">_about-me</p>

      <Accordion>
        <AccordionItem label="personal-info">
          <Row k="location:" v="Chattogram, Bangladesh" />
          <Row k="languages:" v="Bengali, English" />
        </AccordionItem>

        <AccordionItem label="professional-info">
          <Row k="experience:" v="Freelance frontend developer, prior full-time roles at EBISU Technologies & Inversa Innovations" />
          <Row k="stack:" v="React, Next.js, TypeScript,Node.js, Tailwind CSS, Bootstrap, MongoDB, Supabase,Framer" />
          <Row k="ai-tools:" v=" Cohere (embed-v4.0, RAG pipelines)" />
          <Row k="exploring:" v="Looking to expand into OpenAI's ecosystem next." />

          <div className="mt-4 bg-[#0d0906]/55 rounded-lg p-4">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="w-[30px] h-[30px] rounded-full bg-gradient-to-br from-rust to-amberBright shrink-0" />
              <div>
                <div className="text-amberBright text-[13px]">@mitubarua</div>
                <div className="text-textDim text-[11.5px]">Upwork · 18+ jobs · 5.0 rating</div>
              </div>
            </div>
            <pre className="bg-[#0d0906] rounded-lg p-3.5 text-[12px] leading-relaxed text-textMid overflow-x-auto">
{`> currently: RAG + vector search (pgvector, Cohere embed-v4.0)
> shipped: AI dashboard w/ Stripe billing · 18+ Upwork contracts
`}
            </pre>
          </div>
        </AccordionItem>

        <AccordionItem label="contacts">
          <Row k="" v="✉ mitubarua766@email.com" />
        </AccordionItem>
      </Accordion>

      <p className="mt-6 text-textMid text-[14.5px] leading-relaxed max-w-[760px]">
        Freelance frontend developer specializing in React, Next.js, and TypeScript — currently focused on AI-integrated products with Cohere and OpenAI. 
        I care about clean interfaces and code that's easy to hand off.
        
      </p>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-2.5 text-sm text-textMid mb-2">
      {k && <span className="text-amber min-w-[110px]">{k}</span>}
      <span>{v}</span>
    </div>
  );
}
