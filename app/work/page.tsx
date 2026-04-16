"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function WorkPage() {
  const [mainProject, setMainProject] = useState("");
  const [priorities, setPriorities] = useState("");
  const [wins, setWins] = useState("");
  const [blockers, setBlockers] = useState("");

  useEffect(() => {
    setMainProject(localStorage.getItem("work-main-project") || "");
    setPriorities(localStorage.getItem("work-priorities") || "");
    setWins(localStorage.getItem("work-wins") || "");
    setBlockers(localStorage.getItem("work-blockers") || "");
  }, []);

  useEffect(() => {
    localStorage.setItem("work-main-project", mainProject);
  }, [mainProject]);

  useEffect(() => {
    localStorage.setItem("work-priorities", priorities);
  }, [priorities]);

  useEffect(() => {
    localStorage.setItem("work-wins", wins);
  }, [wins]);

  useEffect(() => {
    localStorage.setItem("work-blockers", blockers);
  }, [blockers]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(90,90,160,0.25),_transparent_35%),linear-gradient(to_bottom,_#0b1020,_#05070f_40%,_#020308)] text-white">
      <div className="mx-auto max-w-5xl px-6 py-8 md:px-10 md:py-12">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_30%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-white/80">
                  Execution and results
                </div>
                <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                  Work
                </h1>
                <p className="mt-2 text-white/70">
                  Focus the mission, define the priorities, track wins, and remove blockers.
                </p>
              </div>

              <Link
                href="/"
                className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/15"
              >
                Back Home
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6">
          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Mission
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Main Project</h2>
            <textarea
              className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={mainProject}
              onChange={(e) => setMainProject(e.target.value)}
              placeholder="What is the main project or mission right now?"
            />
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Priorities
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Top Priorities</h2>
            <textarea
              className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={priorities}
              onChange={(e) => setPriorities(e.target.value)}
              placeholder="What are the most important things to execute now?"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Momentum
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Wins / Progress</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={wins}
                onChange={(e) => setWins(e.target.value)}
                placeholder="What progress or wins have you had?"
              />
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Friction
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Blockers / Problems</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={blockers}
                onChange={(e) => setBlockers(e.target.value)}
                placeholder="What is slowing you down or creating pressure?"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}