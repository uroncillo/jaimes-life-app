"use client";

import { useEffect, useState } from "react";
import TopNav from "@/components/TopNav";

export default function FamilyPage() {
  const [homeState, setHomeState] = useState("");
  const [kids, setKids] = useState("");
  const [familyPriority, setFamilyPriority] = useState("");
  const [familyConcern, setFamilyConcern] = useState("");

  useEffect(() => {
    setHomeState(localStorage.getItem("family-home-state") || "");
    setKids(localStorage.getItem("family-kids") || "");
    setFamilyPriority(localStorage.getItem("family-priority") || "");
    setFamilyConcern(localStorage.getItem("family-concern") || "");
  }, []);

  useEffect(() => {
    localStorage.setItem("family-home-state", homeState);
  }, [homeState]);

  useEffect(() => {
    localStorage.setItem("family-kids", kids);
  }, [kids]);

  useEffect(() => {
    localStorage.setItem("family-priority", familyPriority);
  }, [familyPriority]);

  useEffect(() => {
    localStorage.setItem("family-concern", familyConcern);
  }, [familyConcern]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(90,90,160,0.25),_transparent_35%),linear-gradient(to_bottom,_#0b1020,_#05070f_40%,_#020308)] text-white">
      <TopNav />

      <div className="mx-auto max-w-5xl px-6 pb-8 md:px-10 md:pb-12">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_30%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-white/80">
                Home and family
              </div>
              <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                Family
              </h1>
              <p className="mt-2 text-white/70">
                Keep track of home life, children, and what needs your attention.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6">
          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Home
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Home State</h2>
            <textarea
              className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={homeState}
              onChange={(e) => setHomeState(e.target.value)}
              placeholder="How is home life feeling right now?"
            />
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Children
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Kids / Family Updates</h2>
            <textarea
              className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={kids}
              onChange={(e) => setKids(e.target.value)}
              placeholder="What is happening with the kids or close family?"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Priority
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Family Priority</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={familyPriority}
                onChange={(e) => setFamilyPriority(e.target.value)}
                placeholder="What is the most important family priority right now?"
              />
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Concern
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Family Concern</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={familyConcern}
                onChange={(e) => setFamilyConcern(e.target.value)}
                placeholder="Is there anything at home or in the family that worries you?"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}