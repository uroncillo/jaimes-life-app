"use client";

import { useEffect, useState } from "react";
import TopNav from "@/components/TopNav";

export default function DailyPage() {
  const [todayFocus, setTodayFocus] = useState("");
  const [feeling, setFeeling] = useState("");

  useEffect(() => {
    setTodayFocus(localStorage.getItem("daily-focus") || "");
    setFeeling(localStorage.getItem("daily-feeling") || "");
  }, []);

  const saveTodayFocus = (value: string) => {
    setTodayFocus(value);
    localStorage.setItem("daily-focus", value);
    window.dispatchEvent(new Event("daily-updated"));
  };

  const saveFeeling = (value: string) => {
    setFeeling(value);
    localStorage.setItem("daily-feeling", value);
    window.dispatchEvent(new Event("daily-updated"));
  };

  return (
    <main className="min-h-screen bg-white text-black">
      <TopNav />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-6">Daily</h1>

        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-200 p-6">
            <label className="block text-lg font-semibold mb-3">
              Today&apos;s Focus
            </label>
            <textarea
              value={todayFocus}
              onChange={(e) => saveTodayFocus(e.target.value)}
              placeholder="Write today's focus..."
              className="w-full min-h-[140px] rounded-xl border border-gray-300 p-4 outline-none"
            />
          </div>

          <div className="rounded-2xl border border-gray-200 p-6">
            <label className="block text-lg font-semibold mb-3">
              How I Feel Today
            </label>
            <textarea
              value={feeling}
              onChange={(e) => saveFeeling(e.target.value)}
              placeholder="Write how you feel today..."
              className="w-full min-h-[140px] rounded-xl border border-gray-300 p-4 outline-none"
            />
          </div>
        </div>
      </div>
    </main>
  );
}