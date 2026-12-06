import React from 'react'
import { Wallet } from 'lucide-react'
import { ArrowDownToLine } from 'lucide-react'

const TotIncome = () => {
    return (
        <div className="bg-blue-500 w-58 gap-3 h-28 rounded-xl border p-2 shadow-sm">

            {/* Header */}
            <div className="flex justify-between items-center">
                <h2 className="text-sm text-gray-500 font-semibold">
                    Total Income
                </h2>

                <ArrowDownToLine strokeWidth={2.25} size={20} />
            </div>

            {/* Body */}
            <div className="mt-4">
                <h1 className="text-2xl font-bold">₹65,000</h1>
                <p className="text-blue-900 text-sm">
                    +8.3% from last month
                </p>
            </div>

        </div>
    )
}

export default TotIncome
