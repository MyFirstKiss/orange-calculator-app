import React from 'react'
import OrangeCard from '../../components/OrangeCard'
import { orangeTypes } from '../../lib/orange-data'

export default function Page() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-6">รายการส้ม</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {orangeTypes.map((o) => (
          <OrangeCard key={o.id} orange={o} />
        ))}
      </div>
    </main>
  )
}
