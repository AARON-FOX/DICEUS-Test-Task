import React from 'react'

interface CardProps {
  children: React.ReactNode
  title?: string
  className?: string
}

export const Card: React.FC<CardProps> = ({ children, title, className = '' }) => {
  return (
    <div className={`bg-[#161b22] border border-gray-800 rounded-xl p-5 shadow-sm ${className}`}>
      {title && <h3 className="text-lg font-semibold mb-4 text-white/90">{title}</h3>}
      {children}
    </div>
  )
}
