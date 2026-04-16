"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import TopNav from "@/components/TopNav";

export default function HomePage() {
  const [todayFocus, setTodayFocus] = useState("");
  const [feeling, setFeeling] = useState("");

  useEffect(() => {
    const loadData = () => {
      setTodayFocus(localStorage.getItem("daily-focus") || "");
      setFeeling(localStorage.getItem("daily-feeling") || "");
    };

    loadData();

    const interval = setInterval(loadData, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-white text-black">
      <TopNav />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold mb-3">Jaime&apos;s LIFE</h1>
        <p className="text-lg text-gray-600 mb-10">
          Your personal operating system is starting.
        </p>

        <div className="grid gap-6">
          <Link href="/daily" className="block">
            <div className="rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
              <h2 className="text-2xl font-semibold mb-3">Daily</h2>

              <div className="space-y-3 text-sm text-gray-700">
                <div>
                  <span className="font-semibold">Today&apos;s Focus: </span>
                  {todayFocus || "Nothing written yet"}
                </div>

                <div>
                  <span className="font-semibold">How I Feel Today: </span>
                  {feeling || "Nothing written yet"}
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}