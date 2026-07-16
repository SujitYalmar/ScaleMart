import { useMemo, useState, useEffect } from "react";

import MainLayout from "@/components/layout/MainLayout";
import Container from "@/components/ui/Container";
import SearchBar from "@/components/product/SearchBar";
import FilterSidebar from "@/components/product/FilterSidebar";
import SortDropdown from "@/components/product/SortDropdown";
import Pagination from "@/components/product/Pagination";
import ProductGrid from "@/components/product/ProductGrid";

import products from "@/data/products";

const PRODUCTS_PER_PAGE = 8;

const Products = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let data = [...products];

    // Category Filter
    if (selectedCategory !== "All") {
      data = data.filter(
        (item) => item.category === selectedCategory
      );
    }

    // Search
    if (search.trim()) {
      const keyword = search.toLowerCase();

      data = data.filter(
        (item) =>
          item.name.toLowerCase().includes(keyword) ||
          item.category.toLowerCase().includes(keyword)
      );
    }

    // Sorting
    switch (sortBy) {
      case "low":
        data.sort((a, b) => a.price - b.price);
        break;

      case "high":
        data.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        data.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return data;
  }, [search, selectedCategory, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory, sortBy]);

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  const startIndex =
    (currentPage - 1) * PRODUCTS_PER_PAGE;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  return (
    <MainLayout>

      <section className="bg-gray-50 py-10">

        <Container>

          {/* Page Header */}

          <div className="mb-10">

            <h1 className="text-4xl font-bold text-gray-900">
              Fresh Groceries
            </h1>

            <p className="mt-2 text-gray-500">
              Discover fresh groceries delivered to your doorstep.
            </p>

          </div>

          {/* Search + Sort */}

          <div className="mb-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <SearchBar
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

              <SortDropdown
                sortBy={sortBy}
                setSortBy={setSortBy}
              />

            </div>

          </div>

          {/* Layout */}

          <div className="grid gap-8 lg:grid-cols-12">

            {/* Sidebar */}

            <aside className="lg:col-span-3">

              <FilterSidebar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />

            </aside>

            {/* Products */}

            <main className="lg:col-span-9">

              {/* Top */}

              <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

                <div>

                  <h2 className="text-3xl font-bold text-gray-900">
                    Products
                  </h2>

                  <p className="mt-1 text-gray-500">
                    Showing{" "}
                    <span className="font-semibold text-green-600">
                      {filteredProducts.length}
                    </span>{" "}
                    products
                  </p>

                </div>

              </div>

              {/* Products */}

              {filteredProducts.length === 0 ? (

                <div className="rounded-3xl border border-dashed border-gray-300 bg-white py-24 text-center shadow-sm">

                  <div className="text-7xl">
                    🔍
                  </div>

                  <h2 className="mt-6 text-3xl font-bold">
                    No Products Found
                  </h2>

                  <p className="mt-3 text-gray-500">
                    Try searching using another keyword
                    or choose a different category.
                  </p>

                </div>

              ) : (

                <>
                  <ProductGrid
                    products={currentProducts}
                  />

                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />

                </>

              )}

            </main>

          </div>

        </Container>

      </section>

    </MainLayout>
  );
};

export default Products;