import React from 'react'

interface AppetiteBadgeProps {
  level: string
}

export const AppetiteBadge: React.FC<AppetiteBadgeProps> = ({ level }) => {
  const colors: any = {
    High: 'bg-blue-600 text-white',
    Medium: 'bg-yellow-600 text-white',
    Cautious: 'bg-orange-700 text-white',
  }
  return (
    <span className={`px-2 py-0.5 rounded-3xl text-[10px] font-bold uppercase ${colors[level]}`}>
      {level}
    </span>
  )
}
