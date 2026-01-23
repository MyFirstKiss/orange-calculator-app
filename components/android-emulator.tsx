"use client"

import { useState } from "react"
import { Home } from "lucide-react"
import { HomeScreen } from "./screens/home-screen"
import { DataScreen } from "./screens/data-screen"
import { CalculatorScreen } from "./screens/calculator-screen"

export function AndroidEmulator() {
  const [currentScreen, setCurrentScreen] = useState<"home" | "data" | "calculator">("home")
  const [currentTime] = useState(() => {
    const now = new Date()
    return now.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })
  })

  return (
    <div className="relative">
      {/* Android Device Frame */}
      <div className="relative w-[380px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl">
        {/* Screen */}
        <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-inner">
          {/* Status Bar */}
          <div className="bg-white px-6 pt-3 pb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-900">{currentTime}</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-3 border border-slate-900 rounded-sm relative">
                <div className="absolute inset-0.5 bg-slate-900 rounded-[1px]" />
              </div>
            </div>
          </div>

          <div className="h-[720px] bg-gradient-to-b from-orange-50 to-white overflow-y-auto">
            {currentScreen === "home" && <HomeScreen onNavigate={setCurrentScreen} />}
            {currentScreen === "data" && <DataScreen onNavigate={setCurrentScreen} />}
            {currentScreen === "calculator" && <CalculatorScreen onNavigate={setCurrentScreen} />}
          </div>

          {/* Navigation Bar */}
          <div className="bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-center gap-12">
            <button
              onClick={() => setCurrentScreen("home")}
              className="p-2 rounded-full hover:bg-slate-100 transition-colors"
              aria-label="Back"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentScreen("home")}
              className="p-2 rounded-full hover:bg-slate-100 transition-colors"
              aria-label="Home"
            >
              <Home className="w-6 h-6" />
            </button>
            <button className="p-2 rounded-full hover:bg-slate-100 transition-colors" aria-label="Recent">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
              </svg>
            </button>
          </div>
        </div>

        {/* Volume Buttons */}
        <div className="absolute -left-1 top-32 w-1 h-12 bg-slate-900 rounded-l-full" />
        <div className="absolute -left-1 top-48 w-1 h-16 bg-slate-900 rounded-l-full" />

        {/* Power Button */}
        <div className="absolute -right-1 top-40 w-1 h-16 bg-slate-900 rounded-r-full" />
      </div>
    </div>
  )
}
