import React from 'react'
import { Calculator as CalculatorIcon, TrendingUp, Shield, Target } from 'lucide-react'
import NumericInput from './ui/NumericInput'
import InputSlider from './ui/InputSlider'
import Card from './ui/Card'

export default function Calculator({ tradeData, onInputChange, onCalculate, isCalculating }) {
  const isFormValid = () => {
    return tradeData.entryPrice && 
           tradeData.stopLossPrice && 
           tradeData.riskAmount && 
           parseFloat(tradeData.entryPrice) > 0 &&
           parseFloat(tradeData.stopLossPrice) > 0 &&
           parseFloat(tradeData.riskAmount) > 0
  }

  return (
    <Card className="sticky top-24">
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <CalculatorIcon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Trade Calculator</h2>
          <p className="text-sm text-text-secondary">Enter your trade parameters</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Entry Price */}
        <div>
          <NumericInput
            label="Entry Price"
            value={tradeData.entryPrice}
            onChange={(value) => onInputChange('entryPrice', value)}
            placeholder="0.00"
            unit="USD"
            icon={<TrendingUp className="w-4 h-4" />}
          />
        </div>

        {/* Stop Loss Price */}
        <div>
          <NumericInput
            label="Stop Loss Price"
            value={tradeData.stopLossPrice}
            onChange={(value) => onInputChange('stopLossPrice', value)}
            placeholder="0.00"
            unit="USD"
            icon={<Shield className="w-4 h-4" />}
          />
        </div>

        {/* Target Price (Optional) */}
        <div>
          <NumericInput
            label="Target Price (Optional)"
            value={tradeData.targetPrice}
            onChange={(value) => onInputChange('targetPrice', value)}
            placeholder="0.00"
            unit="USD"
            icon={<Target className="w-4 h-4" />}
          />
        </div>

        {/* Risk Amount */}
        <div>
          <NumericInput
            label="Risk Amount"
            value={tradeData.riskAmount}
            onChange={(value) => onInputChange('riskAmount', value)}
            placeholder="0.00"
            unit="USD"
          />
        </div>

        {/* Leverage Slider */}
        <div>
          <InputSlider
            label="Leverage"
            value={tradeData.leverage}
            onChange={(value) => onInputChange('leverage', value)}
            min={1}
            max={100}
            step={1}
            unit="x"
          />
        </div>

        {/* Risk Percentage Slider */}
        <div>
          <InputSlider
            label="Risk per Trade"
            value={tradeData.riskPercentage}
            onChange={(value) => onInputChange('riskPercentage', value)}
            min={0.5}
            max={10}
            step={0.5}
            unit="%"
          />
        </div>

        {/* Calculate Button */}
        <button
          onClick={onCalculate}
          disabled={!isFormValid() || isCalculating}
          className="btn-primary w-full py-4 text-lg font-semibold"
        >
          {isCalculating ? (
            <>
              <div className="inline-block w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Calculating...
            </>
          ) : (
            <>
              <CalculatorIcon className="w-5 h-5 mr-2 inline" />
              Calculate Trade
            </>
          )}
        </button>
      </div>
    </Card>
  )
}