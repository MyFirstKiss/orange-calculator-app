'use client';

import React from 'react';
import Link from 'next/link';
import OrangePriceListWeb from '../../components/OrangePriceListWeb';

export default function LivePricesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-8 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">🍊 ราคาส้มเรียลไทม์</h1>
              <p className="text-orange-100 text-lg">ข้อมูลจากตลาดไท • อัพเดททุก 5 นาที</p>
            </div>
            <Link 
              href="/"
              className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors shadow"
            >
              ← กลับหน้าแรก
            </Link>
          </div>
        </div>
        
        {/* Instructions */}
        <div className="px-6 py-4 bg-blue-50 border-l-4 border-blue-500 mx-6 mt-6 rounded-r-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <h3 className="font-bold text-blue-900 mb-1">วิธีใช้งาน</h3>
              <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                <li>เปิด Terminal ใหม่และไปที่โฟลเดอร์ backend</li>
                <li>รันคำสั่ง: <code className="bg-blue-100 px-2 py-1 rounded">python main.py</code></li>
                <li>รอจนเห็น "Application startup complete"</li>
                <li>กดปุ่ม "รีเฟรช" ด้านล่างเพื่อโหลดข้อมูล</li>
              </ol>
            </div>
          </div>
        </div>
        
        {/* Price List */}
        <div className="px-6 py-8">
          <OrangePriceListWeb />
        </div>
      </div>
    </main>
  );
}
