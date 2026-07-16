import { FiSearch, FiX } from "react-icons/fi";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="relative w-full max-w-2xl">

      {/* Search Icon */}

      <FiSearch
        className="
          absolute
          left-5
          top-1/2
          -translate-y-1/2
          text-xl
          text-gray-400
        "
      />

      {/* Input */}

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search for fruits, vegetables, dairy..."
        className="
          h-14
          w-full
          rounded-2xl
          border
          border-gray-200
          bg-white
          pl-14
          pr-14
          text-base
          shadow-sm
          transition-all
          duration-300
          placeholder:text-gray-400
          focus:border-green-500
          focus:ring-4
          focus:ring-green-100
          focus:outline-none
        "
      />

      {/* Clear Button */}

      {value && (

        <button
          onClick={() =>
            onChange({
              target: { value: "" },
            })
          }
          className="
            absolute
            right-5
            top-1/2
            -translate-y-1/2
            rounded-full
            p-1
            text-gray-500
            transition
            hover:bg-red-100
            hover:text-red-500
          "
        >
          <FiX size={18} />
        </button>

      )}

    </div>
  );
};

export default SearchBar;