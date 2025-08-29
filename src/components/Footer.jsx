import React from 'react'
import { Heart, Github, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-surface/30 mt-16">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <h3 className="text-lg font-semibold text-text-primary mb-2">LeverageLever</h3>
            <p className="text-text-secondary text-sm mb-4">
              Professional crypto trading calculator for position sizing, risk management, and liquidation price estimation.
            </p>
            <div className="flex items-center space-x-4">
              <button className="text-text-secondary hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </button>
              <button className="text-text-secondary hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-text-primary font-medium mb-3">Features</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>Position Sizing</li>
              <li>Risk Management</li>
              <li>Liquidation Calculator</li>
              <li>Risk/Reward Analysis</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-text-primary font-medium mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>Documentation</li>
              <li>API Reference</li>
              <li>Contact Support</li>
              <li>Feature Requests</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-6 flex items-center justify-between text-sm text-text-secondary">
          <p>&copy; 2024 LeverageLever. All rights reserved.</p>
          <p className="flex items-center">
            Made with <Heart className="w-4 h-4 mx-1 text-red-500" /> for traders
          </p>
        </div>
      </div>
    </footer>
  )
}