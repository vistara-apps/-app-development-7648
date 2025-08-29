import React, { useState } from 'react'
import Header from './components/Header'
import Calculator from './components/Calculator'
import Results from './components/Results'
import Footer from './components/Footer'
import { calculateTrade } from './utils/calculations'

function App() {
  const [tradeData, setTradeData] = useState({
    entryPrice: '',
    stopLossPrice: '',
    targetPrice: '',
    riskAmount: '',
    leverage: 1,
    riskPercentage: 2
  })
  
  const [results, setResults] = useState(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const handleCalculate = () => {
    setIsCalculating(true)
    
    // Simulate calculation delay for better UX
    setTimeout(() => {
      const calculatedResults = calculateTrade(tradeData)
      setResults(calculatedResults)
      setIsCalculating(false)
    }, 300)
  }

  const handleInputChange = (field, value) => {
    setTradeData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="container py-8">
        <div className="grid-12 gap-8">
          <div className="col-span-12 lg:col-span-5">
            <Calculator 
              tradeData={tradeData}
              onInputChange={handleInputChange}
              onCalculate={handleCalculate}
              isCalculating={isCalculating}
            />
          </div>
          
          <div className="col-span-12 lg:col-span-7">
            <Results 
              results={results}
              isCalculating={isCalculating}
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

export default App