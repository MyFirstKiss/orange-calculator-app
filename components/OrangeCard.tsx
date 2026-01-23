import React from 'react'
import { OrangeType } from '../lib/orange-data'
import { cn } from '../lib/utils'

type Props = {
  orange: OrangeType
}

export default function OrangeCard({ orange }: Props) {
  return (
    <article className={cn('p-4 rounded-lg shadow-md bg-gradient-to-r', orange.color)}>
      <h3 className="text-lg font-semibold">{orange.name}</h3>
      <p className="text-sm text-gray-800 mt-1">{orange.description}</p>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-sm">ราคา: {orange.pricePerKg} ฿ / กก</div>
        <button className={cn('px-3 py-1 rounded bg-white/90 text-black font-medium')}>ซื้อ</button>
      </div>
    </article>
  )
}
