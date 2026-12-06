import Sidebar from "../comp/Sidebar";
import Navbar from "../comp/Navbar";
import Minicard from "../comp/Minicard";
import AddExpense from "../comp/AddExpense";
import RecentTransactions from "../comp/RecentTransactions";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4">
          <Minicard />
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 mt-6">
            <div className="xl:col-span-2">
              <AddExpense />
            </div>
            <div className="xl:col-span-3">
              <RecentTransactions />
            </div>

          </div>

        </main>

      </div>

    </div>
  );
};

export default Dashboard;