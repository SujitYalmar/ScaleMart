import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiClock,
  FiShield,
  FiTruck,
} from "react-icons/fi";

import heroImage from "@/assets/images/hero.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100">

      {/* Background Blur */}

      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-green-200/40 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-green-300/30 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-16 px-6 py-20 lg:flex-row">

        {/* Left */}

        <div className="flex-1">

          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-5 py-2 text-sm font-semibold text-green-700">

            <FiTruck />

            Delivery in 10 Minutes

          </div>

          {/* Heading */}

          <h1 className="mt-8 text-5xl font-black leading-tight text-gray-900 lg:text-7xl">

            Fresh Groceries

            <span className="mt-2 block text-green-600">
              Delivered
            </span>

            <span className="block">
              To Your Doorstep
            </span>

          </h1>

          {/* Description */}

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">

            Shop fresh fruits, vegetables, dairy, bakery,
            beverages, snacks and daily essentials delivered
            to your doorstep in minutes.

          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              to="/products"
              className="flex items-center gap-2 rounded-2xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-green-700"
            >
              Shop Now

              <FiArrowRight />
            </Link>

            <Link
              to="/products"
              className="rounded-2xl border-2 border-green-600 px-8 py-4 font-semibold text-green-600 transition hover:bg-green-50"
            >
              Explore Products
            </Link>

          </div>

          {/* Trust Cards */}

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-2xl bg-white p-4 shadow-md">

              <FiClock className="mb-3 text-3xl text-green-600" />

              <h3 className="font-bold">
                Fast Delivery
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                10 Minutes
              </p>

            </div>

            <div className="rounded-2xl bg-white p-4 shadow-md">

              <FiShield className="mb-3 text-3xl text-green-600" />

              <h3 className="font-bold">
                Quality
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                100% Fresh
              </p>

            </div>

            <div className="rounded-2xl bg-white p-4 shadow-md">

              <FiTruck className="mb-3 text-3xl text-green-600" />

              <h3 className="font-bold">
                Free Delivery
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Above ₹499
              </p>

            </div>

          </div>

          {/* Stats */}

          <div className="mt-14 flex flex-wrap gap-10">

            <div>

              <h2 className="text-4xl font-black text-green-600">
                10K+
              </h2>

              <p className="mt-1 text-gray-600">
                Products
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black text-green-600">
                50K+
              </h2>

              <p className="mt-1 text-gray-600">
                Happy Customers
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black text-green-600">
                24/7
              </h2>

              <p className="mt-1 text-gray-600">
                Customer Support
              </p>

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="relative flex-1">

          {/* Floating Card */}

          <div className="absolute left-0 top-10 hidden rounded-2xl bg-white p-4 shadow-xl lg:block">

            <p className="text-sm text-gray-500">
              Fresh Fruits
            </p>

            <h3 className="font-bold">
              Up to 30% OFF
            </h3>

          </div>

          <img
            src={heroImage}
            alt="Fresh Grocery"
            className="mx-auto w-full max-w-xl drop-shadow-2xl"
          />

          <div className="absolute bottom-8 right-0 hidden rounded-2xl bg-white p-4 shadow-xl lg:block">

            <p className="text-sm text-gray-500">
              Delivery
            </p>

            <h3 className="font-bold text-green-600">
              In 10 Minutes 🚚
            </h3>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;

