import React from 'react'
import { Wallet } from 'lucide-react'

const currbalance = () => {
    return (
        <div className="bg-green-500 w-58 h-28 rounded-xl border p-2 shadow-sm leading-2
        ">

            {/* Header */}
            <div className="flex justify-between items-center">
                <h2 className="text-sm text-gray-500 font-semibold">
                    Current Balance
                </h2>

                <Wallet size={20} />
            </div>

            {/* Body */}
            <div className="mt-4">
                <h1 className="text-2xl font-bold">₹25,430</h1>
                <p className="text-green-900 text-sm">
                    +2.4% from last month
                </p>
            </div>

        </div>
    )
}

export default currbalance
