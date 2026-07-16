import { FiFilter } from "react-icons/fi";

const SortDropdown = ({ sortBy, setSortBy }) => {
  return (
    <div className="relative w-full md:w-72">

      {/* Icon */}

      <FiFilter
        className="
          pointer-events-none
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-lg
          text-gray-500
        "
      />

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="
          h-14
          w-full
          appearance-none
          rounded-2xl
          border
          border-gray-200
          bg-white
          pl-11
          pr-10
          text-gray-700
          shadow-sm
          transition-all
          duration-300
          focus:border-green-500
          focus:outline-none
          focus:ring-4
          focus:ring-green-100
        "
      >
        <option value="">
          Sort Products
        </option>

        <option value="low">
          💰 Price : Low → High
        </option>

        <option value="high">
          💰 Price : High → Low
        </option>

        <option value="rating">
          ⭐ Highest Rated
        </option>

      </select>

      {/* Dropdown Arrow */}

      <div
        className="
          pointer-events-none
          absolute
          right-4
          top-1/2
          -translate-y-1/2
          text-gray-500
        "
      >
        ▼
      </div>

    </div>
  );
};

export default SortDropdown;