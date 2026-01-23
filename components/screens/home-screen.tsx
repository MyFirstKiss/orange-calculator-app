"use client"

import { Leaf, Database, Calculator } from "lucide-react"
import { Card } from "@/components/ui/card"
import { orangeTypes } from "@/lib/orange-data"

interface HomeScreenProps {
  onNavigate: (screen: "home" | "data" | "calculator") => void
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center pt-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mb-4 shadow-lg">
          <Leaf className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">ข้อมูลผลส้ม</h1>
        <p className="text-slate-600 dark:text-slate-400 text-balance">ระบบจัดการข้อมูลและคำนวณราคาผลส้ม</p>
      </div>

      {/* Orange Image */}
      <div className="flex justify-center">
        <div className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-lg">
          <img src="/images/orange.png" alt="ผลส้ม" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 bg-gradient-to-br from-orange-50 to-white border-orange-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{orangeTypes.length}</div>
            <div className="text-sm text-slate-600 mt-1">ชนิด</div>
          </div>
        </Card>
        <Card className="p-4 bg-gradient-to-br from-orange-50 to-white border-orange-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">A+</div>
            <div className="text-sm text-slate-600 mt-1">เกรด</div>
          </div>
        </Card>
      </div>

      {/* Menu Buttons */}
      <div className="space-y-3 pt-2">
        <button
          onClick={() => onNavigate("data")}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-4 flex items-center gap-3 hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg active:scale-95"
        >
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Database className="w-6 h-6" />
          </div>
          <div className="flex-1 text-left">
            <div className="font-semibold text-lg">ข้อมูลที่จัดเก็บ</div>
            <div className="text-sm text-orange-100">ดูขนาดและมิติของผลส้ม</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate("calculator")}
          className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl p-4 flex items-center gap-3 hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg active:scale-95"
        >
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Calculator className="w-6 h-6" />
          </div>
          <div className="flex-1 text-left">
            <div className="font-semibold text-lg">คำนวณราคา</div>
            <div className="text-sm text-emerald-100">กรอกน้ำหนักเพื่อคำนวณราคา</div>
          </div>
        </button>
      </div>
    </div>
  )
}
