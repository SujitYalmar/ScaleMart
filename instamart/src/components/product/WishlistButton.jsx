import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";

import {
  addToWishlist,
  removeFromWishlist,
} from "@/redux/slices/wishlistSlice";

const WishlistButton = ({ product }) => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  const handleWishlist = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <button
      onClick={handleWishlist}
      className="rounded-full bg-white p-2 shadow transition hover:scale-110"
    >
      {isWishlisted ? (
        <FaHeart className="text-xl text-red-500" />
      ) : (
        <FiHeart className="text-xl text-gray-600" />
      )}
    </button>
  );
};

export default WishlistButton;