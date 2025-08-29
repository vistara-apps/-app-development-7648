import React from 'react'
import { cn } from '../../utils/cn'

export default function InputSlider({ 
  label, 
  value, 
  onChange, 
  min, 
  max, 
  step, 
  unit,
  className,
  ...props 
}) {
  return (
    <div className={cn("space-y-3", className)}>
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-text-primary">
            {label}
          </label>
          <span className="text-sm text-text-secondary">
            {value}{unit}
          </span>
        </div>
      )}
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          {...props}
        />
        
        <style jsx>{`
          .slider::-webkit-slider-thumb {
            appearance: none;
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: hsl(210, 80%, 50%);
            cursor: pointer;
            border: 2px solid hsl(220, 15%, 15%);
          }
          
          .slider::-webkit-slider-thumb:hover {
            background: hsl(210, 80%, 60%);
          }
          
          .slider::-moz-range-thumb {
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: hsl(210, 80%, 50%);
            cursor: pointer;
            border: 2px solid hsl(220, 15%, 15%);
          }
        `}</style>
      </div>
      
      <div className="flex justify-between text-xs text-text-secondary">
        <span>{min}{unit}</span>
        <span>{max}{unit}</span>
      </div>
    </div>
  )
}