import React from 'react'
import marketData from '../../mock/market.json'
import type { MarketUpdate } from '../../types'

export const MarketIntelligence: React.FC = () => {
  const colorMap = {
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
    blue: 'bg-blue-500',
  }

  return (
    <div className="space-y-4">
      {(marketData as MarketUpdate[]).map((item) => (
        <div key={item.id} className="flex items-start gap-3 group cursor-pointer">
          <div className={`mt-1.5 w-3 h-3 rounded-full shrink-0 ${colorMap[item.color]}`} />

          <p className="text-sm text-gray-300 leading-snug group-hover:text-white transition-colors">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  )
}
