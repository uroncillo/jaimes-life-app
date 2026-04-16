"use client";

import { useEffect, useState } from "react";

// Local TopNav fallback to avoid import/module issues with external component file
function TopNav() {
  return (
    <header className="mb-6 flex items-center justify-between">
      <div className="text-lg font-semibold">Jaime's Life</div>
      <nav className="text-sm text-white/70">Body</nav>
    </header>
  );
}

export default function BodyPage() {
  const [training, setTraining] = useState("");
  const [nutrition, setNutrition] = useState("");
  const [recovery, setRecovery] = useState("");
  const [energyScore, setEnergyScore] = useState("");

  useEffect(() => {
    setTraining(localStorage.getItem("body-training") || "");
    setNutrition(localStorage.getItem("body-nutrition") || "");
    setRecovery(localStorage.getItem("body-recovery") || "");
    setEnergyScore(localStorage.getItem("body-energy-score") || "");
  }, []);

  useEffect(() => {
    localStorage.setItem("body-training", training);
  }, [training]);

  useEffect(() => {
    localStorage.setItem("body-nutrition", nutrition);
  }, [nutrition]);

  useEffect(() => {
    localStorage.setItem("body-recovery", recovery);
  }, [recovery]);

  useEffect(() => {
    localStorage.setItem("body-energy-score", energyScore);
  }, [energyScore]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(90,90,160,0.25),_transparent_35%),linear-gradient(to_bottom,_#0b1020,_#05070f_40%,_#020308)] text-white">
      <TopNav />

      <div className="mx-auto max-w-5xl px-6 pb-8 md:px-10 md:pb-12">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_30%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-white/80">
                Physical performance
              </div>
              <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                Body
              </h1>
              <p className="mt-2 text-white/70">
                Train well. Eat well. Recover well. Track your state.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6">
          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Training
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Workout / Movement</h2>
            <textarea
              className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={training}
              onChange={(e) => setTraining(e.target.value)}
              placeholder="What did you train today?"
            />
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Nutrition
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Food / Nutrition</h2>
            <textarea
              className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={nutrition}
              onChange={(e) => setNutrition(e.target.value)}
              placeholder="How did you eat today?"
            />
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Recovery
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Recovery / Sleep / Stress</h2>
            <textarea
              className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={recovery}
              onChange={(e) => setRecovery(e.target.value)}
              placeholder="How is your recovery going?"
            />
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Energy
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Energy Score</h2>
            <input
              type="text"
              className="w-full rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={energyScore}
              onChange={(e) => setEnergyScore(e.target.value)}
              placeholder="Rate your energy today from 1 to 10"
            />
          </div>
        </section>
      </div>
    </main>
  );
}