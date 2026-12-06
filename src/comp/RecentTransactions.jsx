import React from 'react'
import { ClockFading } from 'lucide-react'

const RecentTransactions = () => {
  const transactions = [
    {
      id: 1,
      title: "Pizza",
      category: "Food",
      amount: -350,
      date: "Today",
    },
    {
      id: 2,
      title: "Salary",
      category: "Income",
      amount: 25000,
      date: "1 Jul",
    },
  ];

  return (
    <div className='bg-white shadow-xl rounded-2xl h-75 w-full'>
      <div className='flex justify-between py-3 px-6 bg-gray-800 rounded-full'>
        <ClockFading color="#ffff" />
        <h1 className='text-white'>Recent Transaction</h1>
      </div>
      <div className='px-6 py-4'>
        {transactions.map((item) => (
          <div key={item.id} className='flex justify-between py-2 border-b last:border-b-0'>
            <div>
              <p className='font-semibold'>{item.title}</p>
              <p className='text-sm text-gray-500'>{item.category}</p>
            </div>
            <div className={`text-right ${item.amount < 0 ? 'text-red-500' : 'text-green-500'}`}>
              <p>{item.amount < 0 ? `-${Math.abs(item.amount)}` : `+${item.amount}`}</p>
              <p className='text-sm text-gray-500'>{item.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentTransactions
