import React from 'react'
import { cn } from '../../utils/cn'

export default function NumericInput({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  unit, 
  icon, 
  error,
  className,
  ...props 
}) {
  const handleChange = (e) => {
    const value = e.target.value
    // Allow only numbers and decimal points
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      onChange(value)
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary">
            {icon}
          </div>
        )}
        
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className={cn(
            "input-field",
            icon && "pl-10",
            unit && "pr-12",
            error && "border-error focus:ring-error"
          )}
          {...props}
        />
        
        {unit && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-text-secondary">
            {unit}
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-sm text-error">{error}</p>
      )}
    </div>
  )
}