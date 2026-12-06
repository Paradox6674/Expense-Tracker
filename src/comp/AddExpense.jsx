import { WalletCards } from "lucide-react";

const AddExpense = () => {
  return (
    <div className="bg-white rounded-2xl w-[40] h-180 shadow-lg p-6">

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gray-300 p-2 rounded-lg">
          <WalletCards className="text-violet-600" size={20} />
        </div>

        <h2 className="text-xl font-semibold">
          Add Expense
        </h2>
      </div>

      {/* Form */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="space-y-4"
      >

        {/* Expense Name */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Expense Name
          </label>

          <input
            type="text"
            placeholder="Enter expense name..."
            className="border border-gray-300 w-full px-3 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Amount
          </label>

          <input
            type="number"
            placeholder="Enter amount..."
            className="border border-gray-300 w-full px-3 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Category
          </label>

          <select
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option>Select Category</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Entertainment</option>
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Date
          </label>

          <input
            type="date"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Notes (Optional)
          </label>

          <textarea
            rows="4"
            placeholder="Add a note..."
            className="w-full border border-gray-300 rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500"
          ></textarea>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-lg transition active:scale-95"
        >
          + Add Expense
        </button>

      </form>

    </div>
  );
};

export default AddExpense;