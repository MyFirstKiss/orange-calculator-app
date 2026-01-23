"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-orange-500 to-green-500 text-white p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-8 h-8" />
            <h1 className="text-2xl md:text-3xl font-bold">เอกสารออกแบบระบบ</h1>
          </div>
          <p className="text-white/90">Orange Information & Price Calculator Application</p>
        </Card>

        {/* Navigation Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-blue-600">1</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">ความต้องการทั้งหมด</h3>
            <p className="text-sm text-muted-foreground">อธิบายความต้องการและวิเคราะห์ฟังก์ชัน</p>
            <div className="mt-4 text-sm text-blue-600 font-medium">2 คะแนน</div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-purple-600">2</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">ออกแบบแอป</h3>
            <p className="text-sm text-muted-foreground">Design Diagrams และออกแบบหน้าจอ</p>
            <div className="mt-4 text-sm text-purple-600 font-medium">6 คะแนน</div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-green-600">3</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">ออกแบบฐานข้อมูล</h3>
            <p className="text-sm text-muted-foreground">โครงสร้างและความสัมพันธ์ของตาราง</p>
            <div className="mt-4 text-sm text-green-600 font-medium">4 คะแนน</div>
          </Card>
        </div>

        {/* Content Sections */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">เอกสารที่รวมอยู่</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
              <div>
                <h4 className="font-semibold">1.1 อธิบายความต้องการ</h4>
                <p className="text-sm text-muted-foreground">วัตถุประสงค์, กลุ่มเป้าหมาย, และชนิดผลส้มที่รองรับ</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
              <div>
                <h4 className="font-semibold">1.2 วิเคราะห์ความต้องการ</h4>
                <p className="text-sm text-muted-foreground">ฟังก์ชันหลักและสิ่งที่เกี่ยวข้องในรายวิชา</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
              <div>
                <h4 className="font-semibold">2.1 ไดอะแกรม (5 แบบ)</h4>
                <p className="text-sm text-muted-foreground">Use Case, Class, Activity, Sequence, และ State Diagrams</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
              <div>
                <h4 className="font-semibold">2.2 ออกแบบหน้าจอ</h4>
                <p className="text-sm text-muted-foreground">รายละเอียดหน้าจอทั้ง 3 หน้า พร้อมองค์ประกอบ</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
              <div>
                <h4 className="font-semibold">2.3 อธิบายความสัมพันธ์</h4>
                <p className="text-sm text-muted-foreground">ความสัมพันธ์ระหว่างหน้าจอกับ Design Diagrams</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <div>
                <h4 className="font-semibold">3.1 โครงสร้างฐานข้อมูล</h4>
                <p className="text-sm text-muted-foreground">
                  3 ตาราง: orange_types, orange_measurements, price_calculations
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <div>
                <h4 className="font-semibold">3.2 ER Diagram</h4>
                <p className="text-sm text-muted-foreground">ความสัมพันธ์ระหว่างตาราง (1:N relationships)</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <div>
                <h4 className="font-semibold">3.3 อธิบายความสัมพันธ์</h4>
                <p className="text-sm text-muted-foreground">ความสัมพันธ์กับหน้าจอ, Class Diagram และ Use Cases</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <div>
                <h4 className="font-semibold">3.4 SQL Scripts</h4>
                <p className="text-sm text-muted-foreground">CREATE TABLE statements พร้อม Foreign Keys และ Indexes</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Summary Card */}
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50">
          <h2 className="text-xl font-bold mb-4">สรุปเอกสาร</h2>
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              ครอบคลุมทุกหัวข้อตามโจทย์ (10 คะแนน)
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              มีไดอะแกรม 5 แบบ (เกินความต้องการ 3 แบบ)
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              ฐานข้อมูล 3 ตาราง (เกินความต้องการ 2 ตาราง)
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              มี SQL Scripts พร้อมใช้งาน
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              อธิบายความสัมพันธ์ครบถ้วนทุกส่วน
            </p>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button
            className="flex-1 bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600"
            onClick={() => window.open("/docs/project-documentation.md", "_blank")}
          >
            <FileText className="w-4 h-4 mr-2" />
            เปิดเอกสารฉบับเต็ม
          </Button>
          <Button
            variant="outline"
            className="flex-1 bg-transparent"
            onClick={() => {
              const link = document.createElement("a")
              link.href = "/docs/project-documentation.md"
              link.download = "orange-app-documentation.md"
              link.click()
            }}
          >
            <Download className="w-4 h-4 mr-2" />
            ดาวน์โหลด
          </Button>
        </div>

        {/* Back Button */}
        <Button variant="ghost" className="w-full" onClick={() => (window.location.href = "/")}>
          กลับไปหน้าแอป
        </Button>
      </div>
    </div>
  )
}
