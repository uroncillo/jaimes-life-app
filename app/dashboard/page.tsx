"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import TopNav from "@/components/TopNav";

export default function DashboardPage() {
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

  const [cashOnHand, setCashOnHand] = useState("");
  const [moneyIn, setMoneyIn] = useState("");
  const [moneyOut, setMoneyOut] = useState("");
  const [financialPressure, setFinancialPressure] = useState("");
  const [mainGoal, setMainGoal] = useState("");

  const [romantic, setRomantic] = useState("");
  const [social, setSocial] = useState("");
  const [importantConversation, setImportantConversation] = useState("");
  const [relationshipPriority, setRelationshipPriority] = useState("");

  const [homeState, setHomeState] = useState("");
  const [kids, setKids] = useState("");
  const [familyPriority, setFamilyPriority] = useState("");
  const [familyConcern, setFamilyConcern] = useState("");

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

    setCashOnHand(localStorage.getItem("money-cash-on-hand") || "");
    setMoneyIn(localStorage.getItem("money-in") || "");
    setMoneyOut(localStorage.getItem("money-out") || "");
    setFinancialPressure(localStorage.getItem("money-pressure") || "");
    setMainGoal(localStorage.getItem("money-main-goal") || "");

    setRomantic(localStorage.getItem("relationships-romantic") || "");
    setSocial(localStorage.getItem("relationships-social") || "");
    setImportantConversation(localStorage.getItem("relationships-conversation") || "");
    setRelationshipPriority(localStorage.getItem("relationships-priority") || "");

    setHomeState(localStorage.getItem("family-home-state") || "");
    setKids(localStorage.getItem("family-kids") || "");
    setFamilyPriority(localStorage.getItem("family-priority") || "");
    setFamilyConcern(localStorage.getItem("family-concern") || "");
  }, []);

  const completion = useMemo(() => {
    const checks = [
      todayFocus,
      feeling,
      training,
      nutrition,
      recovery,
      energyScore,
      mainProject,
      priorities,
      wins,
      cashOnHand,
      moneyIn,
      moneyOut,
      financialPressure,
      mainGoal,
      romantic,
      social,
      importantConversation,
      relationshipPriority,
      homeState,
      kids,
      familyPriority,
      familyConcern,
    ];

    const completed = checks.filter((item) => item.trim() !== "").length;
    const total = checks.length;
    const percent = Math.round((completed / total) * 100);

    return { completed, total, percent };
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
    cashOnHand,
    moneyIn,
    moneyOut,
    financialPressure,
    mainGoal,
    romantic,
    social,
    importantConversation,
    relationshipPriority,
    homeState,
    kids,
    familyPriority,
    familyConcern,
  ]);

  const statusLabel =
    completion.percent >= 80
      ? "Strong operating day"
      : completion.percent >= 55
      ? "Good momentum"
      : completion.percent >= 30
      ? "In progress"
      : "Needs attention";

  function PreviewBox({
    label,
    value,
  }: {
    label: string;
    value: string;
  }) {
    return (
      <div>
        <div className="mb-2 text-sm uppercase tracking-[0.2em] text-white/45">
          {label}
        </div>
        <p className="rounded-2xl border border-white/8 bg-black/20 p-4 text-white/85 whitespace-pre-wrap">
          {value || "Nothing written yet..."}
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(90,90,160,0.25),_transparent_35%),linear-gradient(to_bottom,_#0b1020,_#05070f_40%,_#020308)] text-white">
      <TopNav />

      <div className="mx-auto max-w-7xl px-6 pb-8 md:px-10 md:pb-12">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_30%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-white/80">
                  Live control center
                </div>
                <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                  Dashboard
                </h1>
                <p className="mt-2 max-w-2xl text-white/70">
                  One view of your focus, body, work, money, relationships, and family.
                </p>
              </div>

              <Link
                href="/"
                className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/15"
              >
                Back Home
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <div className="text-sm uppercase tracking-[0.2em] text-white/45">
                  Completion
                </div>
                <div className="mt-2 text-4xl font-bold">{completion.percent}%</div>
                <div className="mt-2 text-white/65">
                  {completion.completed} of {completion.total} fields completed
                </div>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <div className="text-sm uppercase tracking-[0.2em] text-white/45">
                  Status
                </div>
                <div className="mt-2 text-3xl font-semibold">{statusLabel}</div>
                <div className="mt-2 text-white/65">
                  Based on all the major life sections.
                </div>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <div className="text-sm uppercase tracking-[0.2em] text-white/45">
                  Energy
                </div>
                <div className="mt-2 text-4xl font-bold">{energyScore || "--"}</div>
                <div className="mt-2 text-white/65">
                  Your latest body energy score.
                </div>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <div className="text-sm uppercase tracking-[0.2em] text-white/45">
                  Main Goal
                </div>
                <div className="mt-2 text-xl font-semibold">
                  {mainGoal || "Not set yet"}
                </div>
                <div className="mt-2 text-white/65">
                  Current money objective.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold">Daily</h2>
              <Link
                href="/daily"
                className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white/80"
              >
                Open
              </Link>
            </div>
            <div className="space-y-4">
              <PreviewBox label="Today's Focus" value={todayFocus} />
              <PreviewBox label="How I Feel" value={feeling} />
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold">Body</h2>
              <Link
                href="/body"
                className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white/80"
              >
                Open
              </Link>
            </div>
            <div className="space-y-4">
              <PreviewBox label="Training" value={training} />
              <PreviewBox label="Nutrition" value={nutrition} />
              <PreviewBox label="Recovery" value={recovery} />
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold">Work</h2>
              <Link
                href="/work"
                className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white/80"
              >
                Open
              </Link>
            </div>
            <div className="space-y-4">
              <PreviewBox label="Main Project" value={mainProject} />
              <PreviewBox label="Top Priorities" value={priorities} />
              <PreviewBox label="Wins / Progress" value={wins} />
              <PreviewBox label="Blockers" value={blockers} />
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold">Money</h2>
              <Link
                href="/money"
                className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white/80"
              >
                Open
              </Link>
            </div>
            <div className="space-y-4">
              <PreviewBox label="Cash on Hand" value={cashOnHand} />
              <PreviewBox label="Money In" value={moneyIn} />
              <PreviewBox label="Money Out" value={moneyOut} />
              <PreviewBox label="Financial Pressure" value={financialPressure} />
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold">Relationships</h2>
              <Link
                href="/relationships"
                className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white/80"
              >
                Open
              </Link>
            </div>
            <div className="space-y-4">
              <PreviewBox label="Love / Romantic Life" value={romantic} />
              <PreviewBox label="Friends / Social Life" value={social} />
              <PreviewBox label="Important Conversation" value={importantConversation} />
              <PreviewBox label="Relationship Priority" value={relationshipPriority} />
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold">Family</h2>
              <Link
                href="/family"
                className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white/80"
              >
                Open
              </Link>
            </div>
            <div className="space-y-4">
              <PreviewBox label="Home State" value={homeState} />
              <PreviewBox label="Kids / Family Updates" value={kids} />
              <PreviewBox label="Family Priority" value={familyPriority} />
              <PreviewBox label="Family Concern" value={familyConcern} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}