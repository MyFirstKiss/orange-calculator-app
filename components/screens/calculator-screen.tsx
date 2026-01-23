"use client"

import { useState } from "react"
import { ArrowLeft, Weight, DollarSign } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { orangeTypes } from "@/lib/orange-data"

interface CalculatorScreenProps {
  onNavigate: (screen: "home" | "data" | "calculator" | "prices") => void
}

export function CalculatorScreen({ onNavigate }: CalculatorScreenProps) {
  const [selectedOrange, setSelectedOrange] = useState(orangeTypes[0])
  const [weight, setWeight] = useState("")
  const [totalPrice, setTotalPrice] = useState<number | null>(null)

  const handleCalculate = () => {
    const weightNum = Number.parseFloat(weight)
    if (!isNaN(weightNum) && weightNum > 0) {
      const price = weightNum * selectedOrange.pricePerKg
      setTotalPrice(price)
    }
  }

  const handleClear = () => {
    setWeight("")
    setTotalPrice(null)
  }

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
        <h1 className="text-2xl font-bold text-slate-900">คำนวณราคา</h1>
      </div>

      {/* Orange Type Selector */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-700">เลือกชนิดผลส้ม</h2>
        <div className="space-y-2">
          {orangeTypes.map((orange) => (
            <button
              key={orange.id}
              onClick={() => {
                setSelectedOrange(orange)
                setTotalPrice(null)
              }}
              className={`w-full p-4 rounded-xl border-2 transition-all active:scale-95 flex items-center gap-3 ${
                selectedOrange.id === orange.id
                  ? "border-orange-500 bg-orange-50 shadow-md"
                  : "border-slate-200 bg-white hover:border-orange-300"
              }`}
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${orange.color} flex-shrink-0 shadow-sm`} />
              <div className="flex-1 text-left">
                <div className="font-semibold text-slate-900">{orange.name}</div>
                <div className="text-sm text-slate-600">{orange.pricePerKg} บาท/กก.</div>
              </div>
              {selectedOrange.id === orange.id && (
                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Price Info */}
      <Card className="p-6 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-emerald-100 mb-1">ราคาต่อกิโลกรัม</div>
            <div className="text-3xl font-bold">{selectedOrange.pricePerKg} บาท</div>
          </div>
          <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
            <DollarSign className="w-8 h-8" />
          </div>
        </div>
      </Card>

      {/* Weight Input */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
          <Weight className="w-4 h-4" />
          กรอกน้ำหนักผลส้ม
        </label>
        <div className="relative">
          <Input
            type="number"
            placeholder="0.00"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="text-2xl font-semibold h-16 pr-16 text-center border-2 border-slate-200 focus:border-emerald-500"
            step="0.01"
            min="0"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg font-medium text-slate-500">กก.</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={handleCalculate}
          className="h-14 text-lg font-semibold bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-lg"
        >
          คำนวณ
        </Button>
        <Button
          onClick={handleClear}
          variant="outline"
          className="h-14 text-lg font-semibold border-2 hover:bg-slate-50 bg-transparent"
        >
          ล้างข้อมูล
        </Button>
      </div>

      {/* Result */}
      {totalPrice !== null && (
        <Card className="p-6 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 shadow-md animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center">
            <div className="text-sm text-slate-600 mb-2">ราคารวมทั้งหมด</div>
            <div className="text-5xl font-bold text-orange-600 mb-1">{totalPrice.toFixed(2)}</div>
            <div className="text-xl text-slate-700">บาท</div>
          </div>

          <div className="mt-4 pt-4 border-t border-orange-200">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">ชนิด:</span>
              <span className="font-semibold text-slate-900">{selectedOrange.name}</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="text-slate-600">น้ำหนัก:</span>
              <span className="font-semibold text-slate-900">{weight} กก.</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="text-slate-600">ราคา/กก.:</span>
              <span className="font-semibold text-slate-900">{selectedOrange.pricePerKg} บาท</span>
            </div>
          </div>
        </Card>
      )}

      {/* Quick Select */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">น้ำหนักที่ใช้บ่อย</h3>
        <div className="grid grid-cols-4 gap-2">
          {[0.5, 1, 2, 5].map((w) => (
            <button
              key={w}
              onClick={() => setWeight(w.toString())}
              className="py-3 px-2 bg-white border-2 border-slate-200 rounded-lg hover:border-emerald-500 hover:bg-emerald-50 transition-all font-semibold text-slate-700 active:scale-95"
            >
              {w} กก.
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
