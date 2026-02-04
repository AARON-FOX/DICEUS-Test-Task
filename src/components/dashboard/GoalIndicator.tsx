import React from 'react'

interface GoalIndicatorProps {
  label: string
  currentValue: string | number
  targetValue?: string | number
  percentage: number
  type: 'gradient' | 'simple'
  statusText?: string
}

export const GoalIndicator: React.FC<GoalIndicatorProps> = ({
  label,
  currentValue,
  targetValue,
  percentage,
  type,
  statusText,
}) => {
  return (
    <div className="mb-6 last:mb-0">
      <div className="flex justify-between items-end mb-2">
        <div>
          <p className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">{label}</p>
          <p className="text-lg font-semibold text-white">{currentValue}</p>
        </div>
        {targetValue && <p className="text-xs text-gray-400 pb-1">{targetValue}</p>}
      </div>

      <div className="relative h-2 w-full bg-gray-800 rounded-full overflow-hidden">
        {type === 'gradient' ? (
          <div className="absolute inset-0 flex">
            <div className="h-full w-1/3 bg-red-500/80" />
            <div className="h-full w-1/3 bg-yellow-500/80" />
            <div className="h-full w-1/3 bg-green-500/80" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gray-700" />
        )}

        <div
          className="absolute top-0 left-0 h-full bg-white transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {statusText && (
        <p className="text-[10px] mt-1 font-medium text-green-400 uppercase tracking-tighter">
          {statusText}
        </p>
      )}
    </div>
  )
}
