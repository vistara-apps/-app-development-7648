export function calculateTrade(tradeData) {
  const {
    entryPrice,
    stopLossPrice,
    targetPrice,
    riskAmount,
    leverage,
    riskPercentage
  } = tradeData

  const entry = parseFloat(entryPrice)
  const stopLoss = parseFloat(stopLossPrice)
  const target = targetPrice ? parseFloat(targetPrice) : null
  const risk = parseFloat(riskAmount)
  const lev = parseFloat(leverage)

  // Determine trade direction (long vs short)
  const isLong = entry > stopLoss

  // Calculate stop loss distance
  const stopLossDistance = Math.abs(entry - stopLoss)
  const stopLossPercentage = (stopLossDistance / entry) * 100

  // Calculate position size based on risk amount
  const positionSize = (risk / stopLossDistance) * entry

  // Calculate notional value (total position value)
  const notionalValue = positionSize

  // Calculate required margin
  const requiredMargin = notionalValue / lev

  // Calculate liquidation price
  let liquidationPrice
  if (isLong) {
    // For long positions, liquidation happens when price drops below entry - (margin/positionSize)*entry
    liquidationPrice = entry * (1 - (1 / lev) * 0.9) // 0.9 accounts for maintenance margin
  } else {
    // For short positions, liquidation happens when price rises above entry + (margin/positionSize)*entry
    liquidationPrice = entry * (1 + (1 / lev) * 0.9)
  }

  // Calculate distance to liquidation
  const liquidationDistance = Math.abs((liquidationPrice - entry) / entry) * 100

  // Calculate risk/reward ratio if target is provided
  let riskRewardRatio = null
  let potentialProfit = null
  
  if (target) {
    const targetDistance = Math.abs(target - entry)
    const targetPercentage = (targetDistance / entry) * 100
    potentialProfit = (targetDistance / entry) * positionSize
    riskRewardRatio = targetDistance / stopLossDistance
  }

  // Assess risk level
  let riskLevel = 'Medium'
  const recommendations = []

  if (lev > 20) {
    riskLevel = 'High'
    recommendations.push('Consider reducing leverage to manage risk better')
  } else if (lev <= 5) {
    riskLevel = 'Low'
  }

  if (liquidationDistance < 10) {
    riskLevel = 'High'
    recommendations.push('Liquidation price is very close - consider reducing leverage')
  }

  if (riskRewardRatio && riskRewardRatio < 1) {
    recommendations.push('Risk/reward ratio is unfavorable - consider adjusting targets')
  } else if (riskRewardRatio && riskRewardRatio >= 2) {
    recommendations.push('Excellent risk/reward ratio for this trade setup')
  }

  if (stopLossPercentage > 5) {
    recommendations.push('Stop loss is relatively wide - ensure this aligns with your strategy')
  }

  return {
    positionSize: Math.round(positionSize),
    notionalValue: Math.round(notionalValue),
    requiredMargin: Math.round(requiredMargin),
    liquidationPrice,
    liquidationDistance,
    riskRewardRatio,
    potentialProfit: potentialProfit ? Math.round(potentialProfit) : null,
    leverage: lev,
    riskAmount: risk,
    riskLevel,
    recommendations,
    isLong,
    stopLossPercentage
  }
}

export function formatCurrency(amount, decimals = 2) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount)
}

export function formatPercentage(percentage, decimals = 2) {
  return `${percentage.toFixed(decimals)}%`
}