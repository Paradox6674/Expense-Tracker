import { Search } from "lucide-react";
import Detail from "./Detail";

const Navbar = () => {
  return (
    <div className="w-full p-6 flex flex-row">
      <div className="flex justify-between items-start w-full">
        <div>
          <h1 className="text-xl font-bold">Good Morning</h1>
          <p className="text-sm font-semibold">Welcome to Expense Tracker</p>
          <p className="text-sm text-gray-600">
            Here's what's happening with your finances today
          </p>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search...."
            className="w-80 border-2 rounded-2xl right-2 top-2 p-2 pl-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="items-center active:scale-95 absolute right-2 top-2 rounded-2xl">
            <Search size={20} />
          </button>
        </div>
      </div>
      <Detail />
    </div>
  );
};

export default Navbar;
