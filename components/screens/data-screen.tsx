"use client"

import { useState } from "react"
import { ArrowLeft, Ruler, Circle, Maximize2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { orangeTypes } from "@/lib/orange-data"

interface DataScreenProps {
  onNavigate: (screen: "home" | "data" | "calculator" | "prices") => void
}

export function DataScreen({ onNavigate }: DataScreenProps) {
  const [selectedOrange, setSelectedOrange] = useState(orangeTypes[0])

  const measurements = [
    {
      id: 1,
      icon: Ruler,
      label: "ความสูง",
      value: selectedOrange.height,
      unit: "ซม.",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 2,
      icon: Circle,
      label: "รัศมี",
      value: selectedOrange.radius,
      unit: "ซม.",
      color: "from-purple-500 to-purple-600",
    },
    {
      id: 3,
      icon: Maximize2,
      label: "เส้นผ่านศูนย์กลาง",
      value: selectedOrange.diameter,
      unit: "ซม.",
      color: "from-pink-500 to-pink-600",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate("home")}
          className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-slate-50 transition-colors active:scale-95"
        >
          <ArrowLeft className="w-5 h-5 text-slate-700" />
        </button>
        <h1 className="text-2xl font-bold text-slate-900">ข้อมูลที่จัดเก็บ</h1>
      </div>

      {/* Orange Type Selector */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-700">เลือกชนิดผลส้ม</h2>
        <div className="grid grid-cols-3 gap-2">
          {orangeTypes.map((orange) => (
            <button
              key={orange.id}
              onClick={() => setSelectedOrange(orange)}
              className={`p-3 rounded-xl border-2 transition-all active:scale-95 ${
                selectedOrange.id === orange.id
                  ? "border-orange-500 bg-orange-50 shadow-md"
                  : "border-slate-200 bg-white hover:border-orange-300"
              }`}
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${orange.color} mx-auto mb-2 shadow-sm`} />
              <div className="text-xs font-medium text-slate-700 text-balance leading-tight">{orange.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Updated Title to Show Selected Orange Type */}
      <Card className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-900">{selectedOrange.name}</h2>
          <p className="text-sm text-slate-600 mt-1">{selectedOrange.description}</p>
        </div>
      </Card>

      {/* Orange Image */}
      <div className="flex justify-center">
        <div className="relative w-40 h-40 rounded-2xl overflow-hidden shadow-lg">
          <img src="/orange-fruit-cross-section.jpg" alt="ผลส้มภาคตัด" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Measurements */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-700">ขนาดและมิติ</h2>

        {measurements.map((item) => {
          const Icon = item.icon
          return (
            <Card key={item.id} className="p-4 bg-white border-slate-200 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-slate-600 mb-1">{item.label}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-slate-900">{item.value}</span>
                    <span className="text-lg text-slate-500">{item.unit}</span>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Additional Info */}
      <Card className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900 mb-1">หมายเหตุ</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              ข้อมูลที่แสดงเป็นค่าเฉลี่ยจากการวัด{selectedOrange.name}คุณภาพดีเกรด A+ ที่มีขนาดมาตรฐาน
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
