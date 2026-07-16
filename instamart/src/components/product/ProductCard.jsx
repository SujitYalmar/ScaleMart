import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiShoppingCart, FiEye } from "react-icons/fi";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

import Rating from "./Rating";
import Price from "./Price";
import WishlistButton from "./WishlistButton";

import { addToCart } from "@/redux/slices/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative overflow-hidden rounded-t-2xl">

        <img
          src={product.image}
          alt={product.name}
          className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Discount Badge */}
        <div className="absolute left-3 top-3">
          <Badge color="red">
            {product.discount}% OFF
          </Badge>
        </div>

        {/* Wishlist */}
        <div className="absolute right-3 top-3">
          <WishlistButton product={product} />
        </div>

      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">

        {/* Category */}
        <p className="text-sm font-medium text-green-600">
          {product.category}
        </p>

        {/* Name */}
        <h2 className="mt-2 line-clamp-2 min-h-[56px] text-xl font-bold text-gray-900">
          {product.name}
        </h2>

        {/* Rating */}
        <div className="mt-3">
          <Rating
            rating={product.rating}
            reviews={product.reviews}
          />
        </div>

        {/* Price */}
        <div className="mt-4">
          <Price
            price={product.price}
            oldPrice={product.oldPrice}
          />
        </div>

        {/* Push buttons to bottom */}
        <div className="mt-auto pt-6">

          <div className="grid grid-cols-2 gap-3">

            <Button
              className="flex items-center justify-center gap-2 whitespace-nowrap"
              onClick={() => dispatch(addToCart(product))}
            >
              <FiShoppingCart />
              Add
            </Button>

            <Link to={`/products/${product.id}`}>
              <Button
                variant="outline"
                className="flex w-full items-center justify-center gap-2"
              >
                <FiEye />
                View
              </Button>
            </Link>

          </div>

        </div>

      </div>

    </Card>
  );
};

export default ProductCard;