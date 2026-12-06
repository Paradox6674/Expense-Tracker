import React from 'react'
import { ArrowUpToLine } from 'lucide-react'

const TotExpense = () => {
    return (
        <div className="bg-red-500 w-58 gap-3 h-28 rounded-xl border p-2 shadow-sm">

            {/* Header */}
            <div className="flex justify-between items-center">
                <h2 className="text-sm text-gray-500 font-semibold">
                    Total Expenses
                </h2>

                <ArrowUpToLine strokeWidth={2.25} size={20} />
            </div>

            {/* Body */}
            <div className="mt-4">
                <h1 className="text-2xl font-bold">₹16,500</h1>
                <p className="text-red-900 text-sm">
                    -5.2% from last month
                </p>
            </div>

        </div>
    )
}

export default TotExpense
