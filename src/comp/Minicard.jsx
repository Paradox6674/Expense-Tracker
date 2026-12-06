import React from 'react'
import Currbalance from '../minicomp/Currbalance'
import TotSaving from '../minicomp/TotSaving'
import TotIncome from '../minicomp/TotIncome'
import TotExpense from '../minicomp/TotExpense'

const Minicard = () => {
  return (
   <div className="flex flex-row gap-2">
      <Currbalance />
      <TotIncome />
      <TotExpense />
      <TotSaving />
   </div>
  )
}

export default Minicard
