import React from 'react'
import { cn } from '../../utils/cn'

export default function Card({ children, className, ...props }) {
  return (
    <div 
      className={cn(
        "bg-surface border border-gray-800 rounded-lg p-6 shadow-card",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}