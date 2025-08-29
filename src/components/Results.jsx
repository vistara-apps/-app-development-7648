import React from 'react'
import { DollarSign, TrendingUp, AlertTriangle, Target, BarChart3, Shield } from 'lucide-react'
import Card from './ui/Card'
import ResultCard from './ui/ResultCard'

export default function Results({ results, isCalculating }) {
  if (isCalculating) {
    return (
      <div className="space-y-6">
        <Card>
          <div className="animate-pulse">
            <div className="h-6 bg-gray-700 rounded mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-700 rounded w-3/4"></div>
              <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  if (!results) {
    return (
      <Card>
        <div className="text-center py-12">
          <div className="flex items-center justify-center w-16 h-16 bg-gray-800 rounded-full mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-gray-500" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">Ready to Calculate</h3>
          <p className="text-text-secondary">Enter your trade parameters and click calculate to see your results.</p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Main Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ResultCard
          title="Position Size"
          value={`$${results.positionSize.toLocaleString()}`}
          subtitle="Total position value"
          icon={<DollarSign className="w-5 h-5" />}
          color="primary"
        />
        
        <ResultCard
          title="Required Margin"
          value={`$${results.requiredMargin.toLocaleString()}`}
          subtitle="Capital needed to open"
          icon={<Shield className="w-5 h-5" />}
          color="accent"
        />
        
        <ResultCard
          title="Liquidation Price"
          value={`$${results.liquidationPrice.toFixed(4)}`}
          subtitle="Automatic close price"
          icon={<AlertTriangle className="w-5 h-5" />}
          color="error"
        />
        
        {results.riskRewardRatio && (
          <ResultCard
            title="Risk/Reward Ratio"
            value={`1:${results.riskRewardRatio.toFixed(2)}`}
            subtitle="Potential profit vs loss"
            icon={<TrendingUp className="w-5 h-5" />}
            color={results.riskRewardRatio >= 2 ? "accent" : results.riskRewardRatio >= 1 ? "primary" : "error"}
          />
        )}
      </div>

      {/* Detailed Analysis */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2" />
          Trade Analysis
        </h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-gray-800">
            <span className="text-text-secondary">Notional Value</span>
            <span className="text-text-primary font-medium">${results.notionalValue.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-800">
            <span className="text-text-secondary">Leverage Used</span>
            <span className="text-text-primary font-medium">{results.leverage}x</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-800">
            <span className="text-text-secondary">Risk Amount</span>
            <span className="text-text-primary font-medium">${results.riskAmount.toLocaleString()}</span>
          </div>
          
          {results.potentialProfit && (
            <div className="flex justify-between items-center py-2 border-b border-gray-800">
              <span className="text-text-secondary">Potential Profit</span>
              <span className="text-accent font-medium">${results.potentialProfit.toLocaleString()}</span>
            </div>
          )}
          
          <div className="flex justify-between items-center py-2">
            <span className="text-text-secondary">Distance to Liquidation</span>
            <span className="text-text-primary font-medium">{results.liquidationDistance.toFixed(2)}%</span>
          </div>
        </div>
      </Card>

      {/* Risk Assessment */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Shield className="w-5 h-5 mr-2" />
          Risk Assessment
        </h3>
        
        <div className="space-y-3">
          {results.riskLevel && (
            <div className={`p-3 rounded-lg ${
              results.riskLevel === 'Low' ? 'bg-accent/10 border border-accent/20' :
              results.riskLevel === 'Medium' ? 'bg-yellow-500/10 border border-yellow-500/20' :
              'bg-error/10 border border-error/20'
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Risk Level</span>
                <span className={`font-medium ${
                  results.riskLevel === 'Low' ? 'text-accent' :
                  results.riskLevel === 'Medium' ? 'text-yellow-400' :
                  'text-error'
                }`}>
                  {results.riskLevel}
                </span>
              </div>
            </div>
          )}
          
          {results.recommendations && results.recommendations.length > 0 && (
            <div className="mt-4">
              <h4 className="text-sm font-medium text-text-primary mb-2">Recommendations</h4>
              <ul className="space-y-2">
                {results.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-text-secondary flex items-start">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}