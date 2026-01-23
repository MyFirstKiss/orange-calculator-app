/**
 * Web-compatible version of OrangePriceList
 * Uses fetch and standard HTML/CSS instead of React Native components
 */

'use client';

import React, { useState, useEffect } from 'react';

// TypeScript interface for orange price data
interface OrangePrice {
  name: string;
  grade: string;
  price_min: number;
  price_max: number;
  unit: string;
}

// Grouped data by variety
interface GroupedOranges {
  variety: string;
  items: OrangePrice[];
}

const API_URL = 'http://localhost:8000/oranges';

const OrangePriceList: React.FC = () => {
  const [oranges, setOranges] = useState<OrangePrice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  // Fetch data from backend
  const fetchOrangePrices = async () => {
    try {
      setError(null);
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: OrangePrice[] = await response.json();
      setOranges(data);
      setLastUpdate(new Date());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'ไม่สามารถเชื่อมต่อกับ backend ได้';
      setError(errorMessage);
      console.error('Error fetching orange prices:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchOrangePrices();
    
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchOrangePrices, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Refresh handler
  const handleRefresh = () => {
    setRefreshing(true);
    fetchOrangePrices();
  };

  // Group oranges by variety (extract variety from name)
  const groupOrangesByVariety = (): GroupedOranges[] => {
    const groups: { [key: string]: OrangePrice[] } = {};

    oranges.forEach((orange) => {
      // Extract variety name (keyword)
      let variety = 'อื่นๆ'; // Default: "Others"
      
      if (orange.name.includes('แมนดาริน')) {
        variety = 'ส้มแมนดาริน';
      } else if (orange.name.includes('เขียวหวาน')) {
        variety = 'ส้มเขียวหวาน';
      } else if (orange.name.includes('สายน้ำผึ้ง')) {
        variety = 'ส้มสายน้ำผึ้ง';
      }

      if (!groups[variety]) {
        groups[variety] = [];
      }
      groups[variety].push(orange);
    });

    // Convert to array
    return Object.keys(groups).map((variety) => ({
      variety,
      items: groups[variety],
    }));
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-500"></div>
        <p className="mt-4 text-lg text-gray-600">กำลังโหลดข้อมูลราคาส้ม...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="text-6xl mb-4">⚠️</div>
        <h3 className="text-xl font-bold text-red-600 mb-2">เกิดข้อผิดพลาด</h3>
        <p className="text-gray-600 text-center mb-4">{error}</p>
        <p className="text-sm text-gray-500 mb-4">💡 ตรวจสอบให้แน่ใจว่า Python backend กำลังทำงานที่ localhost:8000</p>
        <button
          onClick={handleRefresh}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
        >
          ลองอีกครั้ง
        </button>
      </div>
    );
  }

  // Empty state
  if (oranges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="text-6xl mb-4">🍊</div>
        <p className="text-lg text-gray-600">ไม่พบข้อมูลราคาส้ม</p>
      </div>
    );
  }

  const groupedData = groupOrangesByVariety();

  // Main render
  return (
    <div className="w-full">
      {/* Header with refresh button */}
      <div className="flex justify-between items-center mb-6 bg-white rounded-lg shadow p-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">ราคาส้มวันนี้</h2>
          {lastUpdate && (
            <p className="text-sm text-gray-500">
              อัพเดทล่าสุด: {lastUpdate.toLocaleTimeString('th-TH')}
            </p>
          )}
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
            refreshing 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-orange-500 hover:bg-orange-600 text-white'
          }`}
        >
          <span className={refreshing ? 'animate-spin' : ''}>🔄</span>
          {refreshing ? 'กำลังโหลด...' : 'รีเฟรช'}
        </button>
      </div>

      {/* Grouped orange cards */}
      <div className="space-y-8">
        {groupedData.map((group) => (
          <div key={group.variety} className="bg-white rounded-lg shadow-lg p-6">
            {/* Group Header */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-orange-200">
              <h3 className="text-2xl font-bold text-gray-800">{group.variety}</h3>
              <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                {group.items.length} รายการ
              </span>
            </div>

            {/* Orange Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.items.map((orange, index) => (
                <div
                  key={`${orange.name}-${index}`}
                  className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg p-5 border border-orange-200 hover:shadow-md transition-shadow"
                >
                  {/* Card Header */}
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-lg font-semibold text-gray-800 flex-1">
                      {orange.name}
                    </h4>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-xs font-semibold ml-2">
                      {orange.grade}
                    </span>
                  </div>

                  {/* Price Information */}
                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">ราคาต่ำสุด:</span>
                      <span className="text-base font-semibold text-gray-800">
                        ฿{orange.price_min.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">ราคาสูงสุด:</span>
                      <span className="text-base font-semibold text-gray-800">
                        ฿{orange.price_max.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 italic mt-1">
                      หน่วย: {orange.unit}
                    </div>
                  </div>

                  {/* Average Price */}
                  <div className="bg-orange-100 rounded-lg p-3 flex justify-between items-center">
                    <span className="text-sm font-semibold text-orange-800">
                      ราคาเฉลี่ย:
                    </span>
                    <span className="text-xl font-bold text-orange-600">
                      ฿{((orange.price_min + orange.price_max) / 2).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Backend status indicator */}
      <div className="mt-8 text-center">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Backend เชื่อมต่อสำเร็จ
        </div>
      </div>
    </div>
  );
};

export default OrangePriceList;
