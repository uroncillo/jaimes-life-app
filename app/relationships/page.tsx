"use client";

import { useEffect, useState } from "react";
import TopNav from "@/components/TopNav";

export default function RelationshipsPage() {
  const [romantic, setRomantic] = useState("");
  const [social, setSocial] = useState("");
  const [importantConversation, setImportantConversation] = useState("");
  const [relationshipPriority, setRelationshipPriority] = useState("");

  useEffect(() => {
    setRomantic(localStorage.getItem("relationships-romantic") || "");
    setSocial(localStorage.getItem("relationships-social") || "");
    setImportantConversation(localStorage.getItem("relationships-conversation") || "");
    setRelationshipPriority(localStorage.getItem("relationships-priority") || "");
  }, []);

  useEffect(() => {
    localStorage.setItem("relationships-romantic", romantic);
  }, [romantic]);

  useEffect(() => {
    localStorage.setItem("relationships-social", social);
  }, [social]);

  useEffect(() => {
    localStorage.setItem("relationships-conversation", importantConversation);
  }, [importantConversation]);

  useEffect(() => {
    localStorage.setItem("relationships-priority", relationshipPriority);
  }, [relationshipPriority]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(90,90,160,0.25),_transparent_35%),linear-gradient(to_bottom,_#0b1020,_#05070f_40%,_#020308)] text-white">
      <TopNav />

      <div className="mx-auto max-w-5xl px-6 pb-8 md:px-10 md:pb-12">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_30%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-white/80">
                Connection and people
              </div>
              <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                Relationships
              </h1>
              <p className="mt-2 text-white/70">
                Track connection, social energy, and the conversations that matter.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6">
          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Romantic
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Love / Romantic Life</h2>
            <textarea
              className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={romantic}
              onChange={(e) => setRomantic(e.target.value)}
              placeholder="What is happening in your romantic life right now?"
            />
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Social
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Friends / Social Life</h2>
            <textarea
              className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={social}
              onChange={(e) => setSocial(e.target.value)}
              placeholder="How is your social life and connection with people?"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Communication
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Important Conversation</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={importantConversation}
                onChange={(e) => setImportantConversation(e.target.value)}
                placeholder="What conversation do you need to have, or avoid?"
              />
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Priority
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Relationship Priority</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={relationshipPriority}
                onChange={(e) => setRelationshipPriority(e.target.value)}
                placeholder="What is the most important relationship priority right now?"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}