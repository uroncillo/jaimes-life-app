"use client";

import { useEffect, useState } from "react";
import TopNav from "@/components/TopNav";

export default function MoneyPage() {
  const [cashOnHand, setCashOnHand] = useState("");
  const [moneyIn, setMoneyIn] = useState("");
  const [moneyOut, setMoneyOut] = useState("");
  const [financialPressure, setFinancialPressure] = useState("");
  const [mainGoal, setMainGoal] = useState("");

  useEffect(() => {
    setCashOnHand(localStorage.getItem("money-cash-on-hand") || "");
    setMoneyIn(localStorage.getItem("money-in") || "");
    setMoneyOut(localStorage.getItem("money-out") || "");
    setFinancialPressure(localStorage.getItem("money-pressure") || "");
    setMainGoal(localStorage.getItem("money-main-goal") || "");
  }, []);

  useEffect(() => {
    localStorage.setItem("money-cash-on-hand", cashOnHand);
  }, [cashOnHand]);

  useEffect(() => {
    localStorage.setItem("money-in", moneyIn);
  }, [moneyIn]);

  useEffect(() => {
    localStorage.setItem("money-out", moneyOut);
  }, [moneyOut]);

  useEffect(() => {
    localStorage.setItem("money-pressure", financialPressure);
  }, [financialPressure]);

  useEffect(() => {
    localStorage.setItem("money-main-goal", mainGoal);
  }, [mainGoal]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(90,90,160,0.25),_transparent_35%),linear-gradient(to_bottom,_#0b1020,_#05070f_40%,_#020308)] text-white">
      <TopNav />

      <div className="mx-auto max-w-5xl px-6 pb-8 md:px-10 md:pb-12">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_30%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-white/80">
                Financial control
              </div>
              <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                Money
              </h1>
              <p className="mt-2 text-white/70">
                Track cash, pressure, flow, and your next financial target.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6">
          <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
            <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
              Position
            </div>
            <h2 className="mb-4 text-2xl font-semibold">Cash on Hand</h2>
            <textarea
              className="min-h-[120px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
              value={cashOnHand}
              onChange={(e) => setCashOnHand(e.target.value)}
              placeholder="What cash position do you have right now?"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Incoming
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Money In</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={moneyIn}
                onChange={(e) => setMoneyIn(e.target.value)}
                placeholder="What money is expected to come in?"
              />
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Outgoing
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Money Out</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={moneyOut}
                onChange={(e) => setMoneyOut(e.target.value)}
                placeholder="What bills, obligations, or payments are going out?"
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Pressure
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Financial Pressure</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={financialPressure}
                onChange={(e) => setFinancialPressure(e.target.value)}
                placeholder="What is creating pressure financially right now?"
              />
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/7 p-6 shadow-xl backdrop-blur-xl">
              <div className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
                Objective
              </div>
              <h2 className="mb-4 text-2xl font-semibold">Main Money Goal</h2>
              <textarea
                className="min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-white outline-none placeholder:text-white/35"
                value={mainGoal}
                onChange={(e) => setMainGoal(e.target.value)}
                placeholder="What is your main financial goal right now?"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}