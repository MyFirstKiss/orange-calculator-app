import { AndroidEmulator } from "@/components/android-emulator"
import Link from "next/link"

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto p-4 md:p-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">Orange Calculator App</h1>
          <p className="text-lg text-slate-600">แอปพลิเคชันจัดการข้อมูลผลส้มและคำนวณราคา</p>
        </div>

        {/* Quick Links */}
        <div className="flex justify-center gap-4 flex-wrap">
          <Link 
            href="/live-prices"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            🍊 ราคาส้มเรียลไทม์
          </Link>
          <Link 
            href="/oranges"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            📋 รายการส้ม
          </Link>
        </div>

        {/* Android Emulator */}
        <div className="flex justify-center">
          <AndroidEmulator />
        </div>
      </div>
    </div>
  )
}
