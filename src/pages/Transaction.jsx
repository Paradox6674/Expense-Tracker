
import Sidebar from "../comp/Sidebar";
import { CirclePlus, Search } from "lucide-react";
import Detail from "../comp/Detail";
import HistoryTrans from "../comp/History";

const Transaction = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold text-gray-900">
            Transaction
          </h1>

          <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-white shadow-sm transition hover:bg-blue-700 active:scale-95">
            <CirclePlus size={22} />
            Add Transaction
          </button>
        </div>

        {/* Detail */}
        <div className="mt-4">
          <Detail />
        </div>

        {/* Search */}
        <div className="relative mt-6">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search transaction..."
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category Filters */}
        <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
          <button className="rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 active:scale-95">
            All
          </button>

          <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-blue-50 hover:text-blue-600 active:scale-95">
            Food
          </button>

          <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-blue-50 hover:text-blue-600 active:scale-95">
            Shopping
          </button>

          <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-blue-50 hover:text-blue-600 active:scale-95">
            Transport
          </button>

          <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-blue-50 hover:text-blue-600 active:scale-95">
            Bills
          </button>
        </div>

        {/* Transaction History */}
        <div className="mt-6 min-h-0 flex-1 overflow-hidden rounded-3xl bg-white shadow-sm">
          <HistoryTrans />
        </div>
      </div>
    </div>
  );
};

export default Transaction;

