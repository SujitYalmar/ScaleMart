import {
  FiGrid,
  FiShoppingBag,
} from "react-icons/fi";

import {
  GiAppleCore,
  GiTomato,
  GiSlicedBread,
  GiChocolateBar,
} from "react-icons/gi";

import { LuMilk } from "react-icons/lu";

const categories = [
  {
    name: "All",
    icon: <FiGrid />,
  },
  {
    name: "Fruits",
    icon: <GiAppleCore />,
  },
  {
    name: "Vegetables",
    icon: <GiTomato />,
  },
  {
    name: "Dairy",
    icon: <LuMilk />,
  },
  {
    name: "Bakery",
    icon: <GiSlicedBread />,
  },
  {
    name: "Snacks",
    icon: <GiChocolateBar />,
  },
  {
    name: "Grocery",
    icon: <FiShoppingBag />,
  },
];

const FilterSidebar = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="sticky top-28 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold text-gray-900">
        Categories
      </h2>

      <div className="space-y-3">

        {categories.map((category) => {
          const active =
            selectedCategory === category.name;

          return (
            <button
              key={category.name}
              onClick={() =>
                setSelectedCategory(category.name)
              }
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-medium transition-all duration-200 ${
                active
                  ? "bg-green-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-green-50 hover:text-green-600"
              }`}
            >
              <span className="text-xl">
                {category.icon}
              </span>

              <span>
                {category.name}
              </span>
            </button>
          );
        })}

      </div>

    </div>
  );
};

export default FilterSidebar;