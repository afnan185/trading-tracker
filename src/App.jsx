import { useState } from 'react'
import './App.css'
import Button from './components/Button'
import Statistics from './components/Statistics'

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
      <Button handleClick={handleProfit} text="Profit" />
      <Button handleClick={handleLoss} text="Loss" />
      <Button handleClick={handleBreakeven} text="Breakeven" />
      <Statistics profit={profit} loss={loss} breakeven={breakeven} />
    </div>
  )
}

export default App
