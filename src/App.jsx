import Dashboard from "./pages/Dashboard";
import { Routes, Route } from "react-router-dom";
import Transaction from "./pages/Transaction";
import Categories from "./pages/Categories";
import CategoryHistory from "./pages/CategoryHistory";
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transaction" element={<Transaction />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:categoryName" element={<CategoryHistory />} />
      </Routes>
    </div>
  );
};

export default App;
