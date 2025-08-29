import React from 'react'
import { cn } from '../../utils/cn'

export default function ResultCard({ title, value, subtitle, icon, color = "primary" }) {
  const colorClasses = {
    primary: "bg-primary/10 border-primary/20 text-primary",
    accent: "bg-accent/10 border-accent/20 text-accent",
    error: "bg-error/10 border-error/20 text-error",
  }

  return (
    <div className={cn(
      "p-4 rounded-lg border transition-all duration-150 hover:scale-[1.02]",
      colorClasses[color]
    )}>
      <div className="flex items-center justify-between mb-2">
        <div className="text-text-secondary text-sm font-medium">
          {title}
        </div>
        {icon && (
          <div className={cn("opacity-70", color === "primary" && "text-primary", color === "accent" && "text-accent", color === "error" && "text-error")}>
            {icon}
          </div>
        )}
      </div>
      
      <div className="text-2xl font-bold text-text-primary mb-1">
        {value}
      </div>
      
      {subtitle && (
        <div className="text-xs text-text-secondary">
          {subtitle}
        </div>
      )}
    </div>
  )
}