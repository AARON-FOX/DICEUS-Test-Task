import React from 'react'

interface LossRatioProps {
  value: number
}

export const LossRatioBadge: React.FC<LossRatioProps> = ({ value }) => {
  const color = value < 40 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
  return <span className={`px-2 py-0.5 rounded-3xl text-[10px] font-bold ${color}`}>{value}%</span>
}
