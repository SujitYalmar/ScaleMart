import { Link } from "react-router-dom";

import Container from "../../ui/Container";
import SectionTitle from "../../ui/SectionTitle";

import categories from "@/data/categories";

const Categories = () => {
  return (
    <section className="bg-white py-20">
      <Container>

        <div className="mb-12 flex items-end justify-between">

          <SectionTitle
            title="Shop by Category"
            subtitle="Browse our most popular grocery categories."
          />

          <Link
            to="/products"
            className="hidden font-semibold text-green-600 transition hover:text-green-700 md:block"
          >
            View All →
          </Link>

        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">

          {categories.map((category) => (

            <Link
              key={category.id}
              to="/products"
              className={`group rounded-3xl border border-gray-100 ${category.color} p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
            >

              {/* Category Image */}

              <div className="mb-5 overflow-hidden rounded-2xl bg-white shadow-sm">

                <img
                  src={category.image}
                  alt={category.name}
                  className="h-36 w-full object-cover transition duration-300 group-hover:scale-110"
                />

              </div>

              {/* Category Name */}

              <h3 className="text-xl font-bold text-gray-900">
                {category.emoji} {category.name}
              </h3>

              {/* Product Count */}

              <p className="mt-2 text-sm text-gray-500">
                {category.products}
              </p>

              {/* CTA */}

              <div className="mt-5 flex items-center justify-between">

                <span className="font-semibold text-green-600">
                  Shop Now
                </span>

                <span className="text-xl transition-transform group-hover:translate-x-1">
                  →
                </span>

              </div>

            </Link>

          ))}

        </div>

      </Container>
    </section>
  );
};

export default Categories;