"use client";

import { useEffect, useMemo, useState } from "react";
import TopNav from "@/components/TopNav";

export default function VisionPage() {
  const [todayFocus, setTodayFocus] = useState("");
  const [feeling, setFeeling] = useState("");
  const [training, setTraining] = useState("");
  const [nutrition, setNutrition] = useState("");
  const [recovery, setRecovery] = useState("");
  const [energyScore, setEnergyScore] = useState("");
  const [mainProject, setMainProject] = useState("");
  const [priorities, setPriorities] = useState("");
  const [wins, setWins] = useState("");
  const [blockers, setBlockers] = useState("");

  useEffect(() => {
    setTodayFocus(localStorage.getItem("daily-focus") || "");
    setFeeling(localStorage.getItem("daily-feeling") || "");

    setTraining(localStorage.getItem("body-training") || "");
    setNutrition(localStorage.getItem("body-nutrition") || "");
    setRecovery(localStorage.getItem("body-recovery") || "");
    setEnergyScore(localStorage.getItem("body-energy-score") || "");

    setMainProject(localStorage.getItem("work-main-project") || "");
    setPriorities(localStorage.getItem("work-priorities") || "");
    setWins(localStorage.getItem("work-wins") || "");
    setBlockers(localStorage.getItem("work-blockers") || "");
  }, []);

  const reflection = useMemo(() => {
    const hasDaily = todayFocus.trim() || feeling.trim();
    const hasBody =
      training.trim() || nutrition.trim() || recovery.trim() || energyScore.trim();
    const hasWork =
      mainProject.trim() || priorities.trim() || wins.trim() || blockers.trim();

    let overall = "You are still building momentum.";
    if (hasDaily && hasBody && hasWork) {
      overall = "You are operating with structure across mind, body, and work.";
    } else if (
      (hasDaily && hasBody) ||
      (hasDaily && hasWork) ||
      (hasBody && hasWork)
    ) {
      overall =
        "You have momentum in important areas, but one major section still needs attention.";
    }

    const strengths: string[] = [];
    const risks: string[] = [];
    const nextMoves: string[] = [];

    if (todayFocus.trim()) strengths.push("You defined a focus for the day.");
    else risks.push("You have not clearly defined today’s focus.");

    if (feeling.trim())
      strengths.push("You are tracking your emotional state instead of ignoring it.");
    else risks.push("Your emotional state is not being tracked yet.");

    if (training.trim() || nutrition.trim() || recovery.trim()) {
      strengths.push("You are paying attention to your physical condition.");
    } else {
      risks.push("Body awareness is weak right now.");
    }

    if (mainProject.trim() || priorities.trim()) {
      strengths.push("Your work direction is starting to become clearer.");
    } else {
      risks.push("Work direction is too vague right now.");
    }

    if (blockers.trim()) {
      risks.push("You have active blockers that need to be attacked directly.");
      nextMoves.push("Pick one blocker and solve it first.");
    }

    if (wins.trim()) {
      strengths.push("You are recognizing progress, which builds momentum.");
    } else {
      nextMoves.push("Record at least one win, even if it is small.");
    }

    if (!todayFocus.trim()) {
      nextMoves.push("Write one clear focus sentence for today.");
    }

    if (!mainProject.trim()) {
      nextMoves.push("Define your main project in one sentence.");
    }

    if (!training.trim() && !nutrition.trim() && !recovery.trim()) {
      nextMoves.push("Add one body input today: training, nutrition, or recovery.");
    }

    if (!energyScore.trim()) {
      nextMoves.push("Rate your energy from 1 to 10.");
    }

    if (nextMoves.length === 0) {
      nextMoves.push("Keep executing with consistency and review again tonight.");
    }

    return {
      overall,
      strengths: strengths.slice(0, 4),
      risks: risks.slice(0, 4),
      nextMoves: nextMoves.slice(0, 4),
    };
  }, [
    todayFocus,
    feeling,
    training,
    nutrition,
    recovery,
    energyScore,
    mainProject,
    priorities,
    wins,
    blockers,
  ]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(90,90,160,0.25),_transparent_35%),linear-gradient(to_bottom,_#0b1020,_#05070f_40%,_#020308)] text-white">
      <TopNav />

      <div className="mx-auto max-w-6xl px-6 pb-8 md:px-10 md:pb-12">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_30%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-white/80">
                Reflection engine
              </div>
              <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                Vision
              </h1>
              <p className="mt-2 max-w-2xl text-white/70">
                A guided reflection based on what you have written across your system.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6">
          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Overall read
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Current Reflection</h2>
            <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/85">
              {reflection.overall}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Strengths
              </div>
              <div className="space-y-3">
                {reflection.strengths.map((item, index) => (
                  <p
                    key={index}
                    className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/85"
                  >
                    {item}
                  </p>
                ))}
                {reflection.strengths.length === 0 && (
                  <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/60">
                    No strengths identified yet because there is not enough data.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Risks
              </div>
              <div className="space-y-3">
                {reflection.risks.map((item, index) => (
                  <p
                    key={index}
                    className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/85"
                  >
                    {item}
                  </p>
                ))}
                {reflection.risks.length === 0 && (
                  <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/60">
                    No major risks detected yet.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Next moves
              </div>
              <div className="space-y-3">
                {reflection.nextMoves.map((item, index) => (
                  <p
                    key={index}
                    className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/85"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Source inputs
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>Today&apos;s Focus:</strong>{" "}
                {todayFocus || "Nothing written yet..."}
              </p>
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>How I Feel:</strong> {feeling || "Nothing written yet..."}
              </p>
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>Training:</strong> {training || "Nothing written yet..."}
              </p>
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>Nutrition:</strong> {nutrition || "Nothing written yet..."}
              </p>
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>Recovery:</strong> {recovery || "Nothing written yet..."}
              </p>
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>Energy Score:</strong> {energyScore || "Nothing written yet..."}
              </p>
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>Main Project:</strong> {mainProject || "Nothing written yet..."}
              </p>
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>Top Priorities:</strong> {priorities || "Nothing written yet..."}
              </p>
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>Wins:</strong> {wins || "Nothing written yet..."}
              </p>
              <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/75 whitespace-pre-wrap">
                <strong>Blockers:</strong> {blockers || "Nothing written yet..."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}