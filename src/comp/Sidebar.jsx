import { WalletMinimal } from "lucide-react";
import { House } from "lucide-react";
import { ArrowLeftRight } from "lucide-react";
import { FolderSymlink } from "lucide-react";
import { PiggyBank } from "lucide-react";
import { ChartNoAxesColumnIncreasing } from "lucide-react";
import { Settings } from "lucide-react";
import { LogOut } from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-176 w-72 bg-gray-300 p-4 flex flex-col rounded-2xl shadow-lg">
      <div className="flex items-center mb-3">
        <WalletMinimal size={40} color="#4323e1" strokeWidth={2.25} />
        <h1 className="text-2xl leading-tight text-black font-semibold mb-6">
          Expense Tracker
        </h1>
      </div>

      <nav className="flex flex-col gap-2">
        <Link to="/">
          <button className="bg-white flex gap-4 w-full items-center text-[14px] text-purple-600 py-2 px-4 rounded-xl active:scale-95 hover:bg-blue-500 hover:text-white">
            <House size={18} />
            Dashboard
          </button>
        </Link>

        <Link to="/transaction">
          <button className="bg-white flex gap-4 w-full items-center text-[14px] text-purple-600 py-2 px-4 rounded-xl active:scale-95 hover:bg-blue-500 hover:text-white">
            <ArrowLeftRight size={18} />
            Transactions
          </button>
        </Link>
        
        <Link to="/categories">
          <button
            className="bg-white flex gap-4 items-center text-[14px] text-purple-600 py-2 px-4 rounded-xl active:scale-95 hover:bg-blue-500
                               hover:text-white  w-full "
          >
            <FolderSymlink size={18} />
            Categories
          </button>
        </Link>

        <Link to="/budget">
          <button
            className="bg-white flex gap-4 items-center text-[14px] text-purple-600 py-2 px-4 rounded-xl hover:bg-purple-100
                               hover:text-purple-700 transition-all duration-300 w-63.75"
          >
            <PiggyBank size={18} />
            Budget
          </button>
        </Link>

        <button
          className="bg-white flex gap-4 items-center text-[14px] text-purple-600 py-2 px-4 rounded-xl hover:bg-purple-100
                             hover:text-purple-700 transition-all duration-300    "
        >
          <ChartNoAxesColumnIncreasing size={18} />
          Reports
        </button>

        <button
          className="bg-white flex gap-4 items-center text-[14px] text-purple-600 py-2 px-4 rounded-xl hover:bg-purple-100
                             hover:text-purple-700 transition-all duration-300  "
        >
          <Settings size={18} />
          Settings
        </button>
      </nav>
      <div className="mt-auto">
        <div className="bg-purple-100 rounded-xl p-4 text-center mb-5">
          <h3 className="font-semibold"> Upgrade To Premium</h3>
          <button className="mt-3 w-full bg-purple-600 text-white py-2 rounded-lg active:scale-95">
            Upgrade
          </button>
        </div>
      </div>
      <hr className="border-gray-400" />
      <div className="flex justify-center items-center mt-3">
        <button className="bg-transparent flex items-center text-black py-2 px-4 rounded-xl mt-3 hover:bg-gray-400 transition-colors">
          Logout <LogOut color="black" />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
