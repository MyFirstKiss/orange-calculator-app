"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Table, Download, ChevronDown, ChevronUp, Database } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DatabaseSection() {
  const [selectedTable, setSelectedTable] = useState<string>("orange_types")
  const [isExpanded, setIsExpanded] = useState(true)

  // Table 1: orange_types
  const orangeTypesData = [
    { id: 1, orange_id: "tangerine", name: "ส้มสายน้ำผึ้ง", price_per_kg: 45, color: "ส้ม", grade: "A+" },
    { id: 2, orange_id: "green-sweet", name: "ส้มเขียวหวาน", price_per_kg: 35, color: "เขียว", grade: "A" },
    { id: 3, orange_id: "mandarin", name: "ส้มแมนดาริน", price_per_kg: 55, color: "ส้มอ่อน", grade: "A+" },
  ]

  // Table 2: orange_measurements
  const measurementsData = [
    { id: 1, orange_id: "tangerine", height_cm: 7.5, radius_cm: 3.8, diameter_cm: 7.6, weight_avg_g: 120 },
    { id: 2, orange_id: "green-sweet", height_cm: 8.2, radius_cm: 4.1, diameter_cm: 8.2, weight_avg_g: 150 },
    { id: 3, orange_id: "mandarin", height_cm: 6.8, radius_cm: 3.5, diameter_cm: 7.0, weight_avg_g: 100 },
  ]

  // Table 3: price_calculations
  const calculationsData = [
    { id: 1, orange_type: "ส้มสายน้ำผึ้ง", weight_kg: 2.5, price_per_kg: 45, total_price: 112.5, date: "2024-01-15" },
    { id: 2, orange_type: "ส้มเขียวหวาน", weight_kg: 3.0, price_per_kg: 35, total_price: 105.0, date: "2024-01-15" },
    { id: 3, orange_type: "ส้มแมนดาริน", weight_kg: 1.5, price_per_kg: 55, total_price: 82.5, date: "2024-01-16" },
    { id: 4, orange_type: "ส้มสายน้ำผึ้ง", weight_kg: 4.0, price_per_kg: 45, total_price: 180.0, date: "2024-01-16" },
  ]

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">ฐานข้อมูล (Database Design)</h2>
          <p className="text-slate-600 mt-1">โครงสร้างตารางข้อมูลในระบบ</p>
        </div>
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {isExpanded ? "ซ่อน" : "แสดง"}
        </Button>
      </div>

      {isExpanded && (
        <>
          {/* Table Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedTable("orange_types")}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg whitespace-nowrap transition-all ${
                selectedTable === "orange_types"
                  ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg scale-105"
                  : "bg-white text-slate-700 hover:bg-slate-100 shadow"
              }`}
            >
              <Table className="w-5 h-5" />
              <span className="font-medium">orange_types</span>
            </button>
            <button
              onClick={() => setSelectedTable("measurements")}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg whitespace-nowrap transition-all ${
                selectedTable === "measurements"
                  ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg scale-105"
                  : "bg-white text-slate-700 hover:bg-slate-100 shadow"
              }`}
            >
              <Table className="w-5 h-5" />
              <span className="font-medium">measurements</span>
            </button>
            <button
              onClick={() => setSelectedTable("calculations")}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg whitespace-nowrap transition-all ${
                selectedTable === "calculations"
                  ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg scale-105"
                  : "bg-white text-slate-700 hover:bg-slate-100 shadow"
              }`}
            >
              <Table className="w-5 h-5" />
              <span className="font-medium">calculations</span>
            </button>
          </div>

          {/* Table Content */}
          <div className="space-y-6">
            {/* Table: orange_types */}
            {selectedTable === "orange_types" && (
              <div>
                <Card className="overflow-hidden shadow-lg">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4">
                    <h3 className="font-bold text-xl flex items-center gap-2">
                      <Database className="w-6 h-6" />
                      ตาราง: orange_types
                    </h3>
                    <p className="text-purple-100 text-sm mt-1">เก็บข้อมูลชนิดและราคาของผลส้ม</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-purple-100 border-b-2 border-purple-300">
                        <tr>
                          <th className="px-4 py-3 text-left font-bold text-purple-900">id</th>
                          <th className="px-4 py-3 text-left font-bold text-purple-900">orange_id</th>
                          <th className="px-4 py-3 text-left font-bold text-purple-900">name</th>
                          <th className="px-4 py-3 text-right font-bold text-purple-900">price_per_kg</th>
                          <th className="px-4 py-3 text-left font-bold text-purple-900">color</th>
                          <th className="px-4 py-3 text-center font-bold text-purple-900">grade</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orangeTypesData.map((row, index) => (
                          <tr key={row.id} className={index % 2 === 0 ? "bg-white" : "bg-purple-50/50"}>
                            <td className="px-4 py-3 border-b border-purple-100 font-medium">{row.id}</td>
                            <td className="px-4 py-3 border-b border-purple-100 font-mono text-sm">{row.orange_id}</td>
                            <td className="px-4 py-3 border-b border-purple-100 font-semibold">{row.name}</td>
                            <td className="px-4 py-3 border-b border-purple-100 text-right font-bold text-green-600 text-lg">
                              {row.price_per_kg}
                            </td>
                            <td className="px-4 py-3 border-b border-purple-100">{row.color}</td>
                            <td className="px-4 py-3 border-b border-purple-100 text-center">
                              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-bold">
                                {row.grade}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>

                <Card className="p-6 mt-4 bg-gradient-to-br from-purple-50 to-white border-purple-200 shadow-md">
                  <h4 className="font-bold text-purple-900 mb-4 text-lg">โครงสร้างตาราง</h4>
                  <div className="space-y-2 text-sm text-purple-800 font-mono">
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">id</strong> INT PRIMARY KEY - รหัสอ้างอิง
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">orange_id</strong> VARCHAR(50) UNIQUE - รหัสชนิดส้ม
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">name</strong> VARCHAR(100) - ชื่อส้ม
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">price_per_kg</strong> DECIMAL(10,2) - ราคา/กก.
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">color</strong> VARCHAR(50) - สี
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">grade</strong> VARCHAR(10) - เกรด
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t-2 border-purple-300">
                    <p className="text-sm text-purple-900 font-bold mb-1">ใช้ในหน้าจอ:</p>
                    <p className="text-sm text-purple-700">หน้าแรก, ข้อมูลที่จัดเก็บ, คำนวณราคา</p>
                  </div>
                </Card>
              </div>
            )}

            {/* Table: orange_measurements */}
            {selectedTable === "measurements" && (
              <div>
                <Card className="overflow-hidden shadow-lg">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4">
                    <h3 className="font-bold text-xl flex items-center gap-2">
                      <Database className="w-6 h-6" />
                      ตาราง: orange_measurements
                    </h3>
                    <p className="text-purple-100 text-sm mt-1">เก็บข้อมูลมิติและขนาดของผลส้ม</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-purple-100 border-b-2 border-purple-300">
                        <tr>
                          <th className="px-4 py-3 text-left font-bold text-purple-900">id</th>
                          <th className="px-4 py-3 text-left font-bold text-purple-900">orange_id</th>
                          <th className="px-4 py-3 text-right font-bold text-purple-900">height_cm</th>
                          <th className="px-4 py-3 text-right font-bold text-purple-900">radius_cm</th>
                          <th className="px-4 py-3 text-right font-bold text-purple-900">diameter_cm</th>
                          <th className="px-4 py-3 text-right font-bold text-purple-900">weight_avg_g</th>
                        </tr>
                      </thead>
                      <tbody>
                        {measurementsData.map((row, index) => (
                          <tr key={row.id} className={index % 2 === 0 ? "bg-white" : "bg-purple-50/50"}>
                            <td className="px-4 py-3 border-b border-purple-100 font-medium">{row.id}</td>
                            <td className="px-4 py-3 border-b border-purple-100 font-mono text-sm">{row.orange_id}</td>
                            <td className="px-4 py-3 border-b border-purple-100 text-right text-blue-600 font-bold">
                              {row.height_cm}
                            </td>
                            <td className="px-4 py-3 border-b border-purple-100 text-right text-blue-600 font-bold">
                              {row.radius_cm}
                            </td>
                            <td className="px-4 py-3 border-b border-purple-100 text-right text-blue-600 font-bold">
                              {row.diameter_cm}
                            </td>
                            <td className="px-4 py-3 border-b border-purple-100 text-right text-green-600 font-bold">
                              {row.weight_avg_g}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>

                <Card className="p-6 mt-4 bg-gradient-to-br from-purple-50 to-white border-purple-200 shadow-md">
                  <h4 className="font-bold text-purple-900 mb-4 text-lg">โครงสร้างตาราง</h4>
                  <div className="space-y-2 text-sm text-purple-800 font-mono">
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">id</strong> INT PRIMARY KEY - รหัสอ้างอิง
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">orange_id</strong> VARCHAR(50) FOREIGN KEY - เชื่อมกับ
                      orange_types
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">height_cm</strong> DECIMAL(5,2) - ความสูง (ซม.)
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">radius_cm</strong> DECIMAL(5,2) - รัศมี (ซม.)
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">diameter_cm</strong> DECIMAL(5,2) - เส้นผ่านศูนย์กลาง (ซม.)
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">weight_avg_g</strong> INT - น้ำหนักเฉลี่ย (กรัม)
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t-2 border-purple-300 space-y-2">
                    <div>
                      <p className="text-sm text-purple-900 font-bold mb-1">ความสัมพันธ์:</p>
                      <p className="text-sm text-purple-700 bg-yellow-50 p-2 rounded font-mono">
                        FOREIGN KEY (orange_id) → orange_types(orange_id)
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-purple-900 font-bold mb-1">ใช้ในหน้าจอ:</p>
                      <p className="text-sm text-purple-700">ข้อมูลที่จัดเก็บ</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Table: price_calculations */}
            {selectedTable === "calculations" && (
              <div>
                <Card className="overflow-hidden shadow-lg">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4">
                    <h3 className="font-bold text-xl flex items-center gap-2">
                      <Database className="w-6 h-6" />
                      ตาราง: price_calculations
                    </h3>
                    <p className="text-purple-100 text-sm mt-1">บันทึกประวัติการคำนวณราคา</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-purple-100 border-b-2 border-purple-300">
                        <tr>
                          <th className="px-4 py-3 text-left font-bold text-purple-900">id</th>
                          <th className="px-4 py-3 text-left font-bold text-purple-900">orange_type</th>
                          <th className="px-4 py-3 text-right font-bold text-purple-900">weight_kg</th>
                          <th className="px-4 py-3 text-right font-bold text-purple-900">price_per_kg</th>
                          <th className="px-4 py-3 text-right font-bold text-purple-900">total_price</th>
                          <th className="px-4 py-3 text-center font-bold text-purple-900">date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {calculationsData.map((row, index) => (
                          <tr key={row.id} className={index % 2 === 0 ? "bg-white" : "bg-purple-50/50"}>
                            <td className="px-4 py-3 border-b border-purple-100 font-medium">{row.id}</td>
                            <td className="px-4 py-3 border-b border-purple-100 font-semibold">{row.orange_type}</td>
                            <td className="px-4 py-3 border-b border-purple-100 text-right text-blue-600 font-bold">
                              {row.weight_kg}
                            </td>
                            <td className="px-4 py-3 border-b border-purple-100 text-right text-orange-600 font-bold">
                              {row.price_per_kg}
                            </td>
                            <td className="px-4 py-3 border-b border-purple-100 text-right font-bold text-green-600 text-lg">
                              {row.total_price.toFixed(2)}
                            </td>
                            <td className="px-4 py-3 border-b border-purple-100 text-center text-slate-600 text-sm">
                              {row.date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>

                <Card className="p-6 mt-4 bg-gradient-to-br from-purple-50 to-white border-purple-200 shadow-md">
                  <h4 className="font-bold text-purple-900 mb-4 text-lg">โครงสร้างตาราง</h4>
                  <div className="space-y-2 text-sm text-purple-800 font-mono">
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">id</strong> INT PRIMARY KEY AUTO_INCREMENT - รหัสอ้างอิง
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">orange_type</strong> VARCHAR(100) - ชื่อชนิดส้ม
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">weight_kg</strong> DECIMAL(10,2) - น้ำหนัก (กก.)
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">price_per_kg</strong> DECIMAL(10,2) - ราคา/กก.
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">total_price</strong> DECIMAL(10,2) - ราคารวม
                    </p>
                    <p className="p-2 bg-white rounded">
                      <strong className="text-purple-900">date</strong> DATE - วันที่คำนวณ
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t-2 border-purple-300 space-y-2">
                    <div>
                      <p className="text-sm text-purple-900 font-bold mb-1">ใช้ในหน้าจอ:</p>
                      <p className="text-sm text-purple-700">คำนวณราคา (บันทึกผลการคำนวณ)</p>
                    </div>
                    <div>
                      <p className="text-sm text-purple-900 font-bold mb-1">Logic การคำนวณ:</p>
                      <p className="text-sm text-purple-700 bg-green-50 p-2 rounded font-mono">
                        total_price = weight_kg × price_per_kg
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>

          {/* Database Overview */}
          <Card className="p-6 bg-gradient-to-br from-slate-50 to-white border-slate-200 shadow-lg">
            <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-xl">
              <Download className="w-6 h-6" />
              สรุปโครงสร้างฐานข้อมูล
            </h4>
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="p-4 bg-white border-2 border-purple-300 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <p className="font-bold text-purple-900">1. orange_types</p>
                </div>
                <p className="text-slate-700 text-sm mb-2">เก็บข้อมูลชนิดส้ม ราคา และคุณสมบัติพื้นฐาน</p>
                <p className="text-purple-600 text-xs font-semibold">→ ใช้ในทุกหน้าจอ</p>
              </Card>

              <Card className="p-4 bg-white border-2 border-blue-300 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <p className="font-bold text-blue-900">2. orange_measurements</p>
                </div>
                <p className="text-slate-700 text-sm mb-2">เก็บข้อมูลขนาด มิติ และน้ำหนักของส้ม</p>
                <p className="text-blue-600 text-xs font-semibold">→ ใช้ในหน้าข้อมูลที่จัดเก็บ</p>
              </Card>

              <Card className="p-4 bg-white border-2 border-green-300 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <p className="font-bold text-green-900">3. price_calculations</p>
                </div>
                <p className="text-slate-700 text-sm mb-2">บันทึกประวัติการคำนวณราคาทั้งหมด</p>
                <p className="text-green-600 text-xs font-semibold">→ ใช้ในหน้าคำนวณราคา</p>
              </Card>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg">
              <p className="font-bold text-slate-900 mb-3">ความสัมพันธ์ระหว่างตาราง (Relationships):</p>
              <div className="space-y-2 text-sm font-mono bg-white p-3 rounded">
                <p className="text-purple-700">
                  <strong>orange_types.orange_id</strong> ←→ <strong>orange_measurements.orange_id</strong> (1:1)
                </p>
                <p className="text-green-700">
                  <strong>orange_types.name</strong> → <strong>price_calculations.orange_type</strong> (1:N)
                </p>
              </div>
            </div>
          </Card>
        </>
      )}
    </section>
  )
}
