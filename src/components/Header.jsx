import React from 'react'
import { BarChart3, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b border-gray-800 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">LeverageLever</h1>
              <p className="text-sm text-text-secondary">Crypto Trading Calculator</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="btn-secondary text-sm py-2 px-4">
              <User className="w-4 h-4 mr-2 inline" />
              Sign In
            </button>
            <button className="btn-primary text-sm py-2 px-4">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}