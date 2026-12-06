
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  ArrowUpAZ,
  ArrowDownAZ,
  Trash2,
  Pencil,
  Tag,
  X,
  ChevronRight,
} from "lucide-react";
import Sidebar from "../comp/Sidebar";

const Categories = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([
    { id: 1, name: "Food", color: "bg-orange-100 text-orange-600" },
    { id: 2, name: "Shopping", color: "bg-purple-100 text-purple-600" },
    { id: 3, name: "Transport", color: "bg-blue-100 text-blue-600" },
    {
      id: 4,
      name: "Entertainment",
      color: "bg-pink-100 text-pink-600",
    },
    { id: 5, name: "Bills", color: "bg-red-100 text-red-600" },
    { id: 6, name: "Health", color: "bg-green-100 text-green-600" },
  ]);

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [showModal, setShowModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  const filteredCategories = [...categories]
    .filter((category) =>
      category.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const addCategory = () => {
    if (!newCategory.trim()) return;

    const exists = categories.some(
      (category) =>
        category.name.toLowerCase() === newCategory.trim().toLowerCase()
    );

    if (exists) {
      alert("Category already exists!");
      return;
    }

    const newItem = {
      id: Date.now(),
      name: newCategory.trim(),
      color: "bg-indigo-100 text-indigo-600",
    };

    setCategories([...categories, newItem]);
    setNewCategory("");
    setShowModal(false);
  };

  const deleteCategory = (e, id) => {
    e.stopPropagation();

    setCategories(
      categories.filter((category) => category.id !== id)
    );
  };

  const editCategory = (e, category) => {
    e.stopPropagation();

    const updatedName = prompt(
      "Enter new category name:",
      category.name
    );

    if (!updatedName || !updatedName.trim()) return;

    setCategories(
      categories.map((item) =>
        item.id === category.id
          ? {
              ...item,
              name: updatedName.trim(),
            }
          : item
      )
    );
  };

  const openCategoryHistory = (categoryName) => {
    navigate(
      `/categories/${encodeURIComponent(categoryName)}`
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Categories
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Organize and manage your spending categories.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Category
          </button>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Tag size={21} />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Total Categories
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {categories.length}
                </h2>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                {sortOrder === "asc" ? (
                  <ArrowUpAZ size={21} />
                ) : (
                  <ArrowDownAZ size={21} />
                )}
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Sort Order
                </p>

                <h2 className="mt-1 text-lg font-bold text-gray-900">
                  {sortOrder === "asc"
                    ? "Ascending"
                    : "Descending"}
                </h2>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                <Search size={21} />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Showing
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {filteredCategories.length}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Category Card */}
        <div className="mt-6 rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSortOrder("asc")}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  sortOrder === "asc"
                    ? "border-blue-200 bg-blue-50 text-blue-600"
                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                <ArrowUpAZ size={17} />
                A-Z
              </button>

              <button
                onClick={() => setSortOrder("desc")}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  sortOrder === "desc"
                    ? "border-blue-200 bg-blue-50 text-blue-600"
                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                <ArrowDownAZ size={17} />
                Z-A
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="p-5">
            {filteredCategories.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {filteredCategories.map((category) => (
                  <div
                    key={category.id}
                    onClick={() =>
                      openCategoryHistory(category.name)
                    }
                    className="group cursor-pointer rounded-xl border border-gray-200 p-4 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${category.color}`}
                        >
                          <Tag size={19} />
                        </div>

                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {category.name}
                          </h3>

                          <p className="mt-0.5 text-xs text-gray-400">
                            View transaction history
                          </p>
                        </div>
                      </div>

                      <ChevronRight
                        size={20}
                        className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                      />
                    </div>

                    {/* Actions */}
                    <div
                      className="mt-4 flex justify-end gap-2 border-t border-gray-100 pt-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={(e) =>
                          editCategory(e, category)
                        }
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-blue-600"
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={(e) =>
                          deleteCategory(e, category.id)
                        }
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                  <Search size={24} />
                </div>

                <h3 className="mt-4 font-semibold text-gray-800">
                  No categories found
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Try searching with a different category name.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Add Category Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Add Category
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Create a new spending category.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category Name
              </label>

              <input
                type="text"
                autoFocus
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    addCategory();
                  }
                }}
                placeholder="e.g. Travel"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={addCategory}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Add Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;

