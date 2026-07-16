import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:flex-row">

      {/* Left */}

      <div className="text-sm text-gray-500">
        Page{" "}
        <span className="font-semibold text-green-600">
          {currentPage}
        </span>{" "}
        of{" "}
        <span className="font-semibold">
          {totalPages}
        </span>
      </div>

      {/* Right */}

      <div className="flex items-center gap-2">

        {/* Previous */}

        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 font-medium transition-all duration-300 ${
            currentPage === 1
              ? "cursor-not-allowed bg-gray-100 text-gray-400"
              : "border border-gray-200 hover:border-green-600 hover:bg-green-600 hover:text-white"
          }`}
        >
          <FiChevronLeft />
          Previous
        </button>

        {/* Pages */}

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => onPageChange(index + 1)}
            className={`h-11 w-11 rounded-xl font-semibold transition-all duration-300 ${
              currentPage === index + 1
                ? "bg-green-600 text-white shadow-md"
                : "border border-gray-200 hover:border-green-600 hover:bg-green-50 hover:text-green-600"
            }`}
          >
            {index + 1}
          </button>
        ))}

        {/* Next */}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 font-medium transition-all duration-300 ${
            currentPage === totalPages
              ? "cursor-not-allowed bg-gray-100 text-gray-400"
              : "border border-gray-200 hover:border-green-600 hover:bg-green-600 hover:text-white"
          }`}
        >
          Next
          <FiChevronRight />
        </button>

      </div>

    </div>
  );
};

export default Pagination;