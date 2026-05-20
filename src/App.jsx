import { useState } from 'react'

function App() {
  const [profit, setProfit] = useState(0)
  const [loss, setLoss] = useState(0)
  const [breakeven, setBreakeven] = useState(0)

  const handleProfit = () => {
    setProfit(profit + 1)
  }

  const handleLoss = () => {
    setLoss(loss + 1)
  }

  const handleBreakeven = () => {
    setBreakeven(breakeven + 1)
  }

  return (
    <div>
      <h1>Day Trading Tracker</h1>
      <button onClick={handleProfit}>Profit</button>
      <button onClick={handleLoss}>Loss</button>
      <button onClick={handleBreakeven}>Breakeven</button>
    </div>
  )
}

export default App
