import StatisticLine from './StatisticLine'

function Statistics({ profit, loss, breakeven }) {
  if (profit === 0 && loss === 0 && breakeven === 0) {
    return <p>No trades logged yet</p>
  }

  const totalTrades = profit + loss + breakeven
  const winRate = ((profit / totalTrades) * 100).toFixed(1)
  const netScore = profit - loss

  return (
    <table>
      <tbody>
        <StatisticLine text="Profit" value={profit} />
        <StatisticLine text="Loss" value={loss} />
        <StatisticLine text="Breakeven" value={breakeven} />
        <StatisticLine text="Total Trades" value={totalTrades} />
        <StatisticLine text="Win Rate (%)" value={winRate} />
        <StatisticLine text="Net Score" value={netScore} />
      </tbody>
    </table>
  )
}

export default Statistics
