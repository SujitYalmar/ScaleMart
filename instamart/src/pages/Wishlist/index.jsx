import { useDispatch, useSelector } from "react-redux";

import MainLayout from "@/components/layout/MainLayout";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import { addToCart } from "@/redux/slices/cartSlice";
import { removeFromWishlist } from "@/redux/slices/wishlistSlice";

const Wishlist = () => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  return (
    <MainLayout>
      <Container>

        <div className="py-12">

          <h1 className="mb-8 text-4xl font-bold">
            ❤️ My Wishlist
          </h1>

          {wishlistItems.length === 0 ? (

            <div className="rounded-2xl border bg-white py-20 text-center shadow-sm">

              <div className="text-7xl">
                💔
              </div>

              <h2 className="mt-5 text-3xl font-bold">
                Your Wishlist is Empty
              </h2>

              <p className="mt-3 text-gray-500">
                Save products you love and they'll appear here.
              </p>

            </div>

          ) : (

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {wishlistItems.map((item) => (

                <div
                  key={item.id}
                  className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-lg"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="mx-auto h-52 w-full rounded-xl object-cover"
                  />

                  <h2 className="mt-5 text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="mt-2 text-gray-500">
                    {item.category}
                  </p>

                  <div className="mt-3 flex items-center justify-between">

                    <span className="text-2xl font-bold text-green-600">
                      ₹{item.price}
                    </span>

                    <span className="text-yellow-500">
                      ⭐ {item.rating}
                    </span>

                  </div>

                  <div className="mt-6 flex gap-3">

                    <Button
                      className="flex-1"
                      onClick={() =>
                        dispatch(addToCart(item))
                      }
                    >
                      Add To Cart
                    </Button>

                    <Button
                      variant="danger"
                      onClick={() =>
                        dispatch(removeFromWishlist(item.id))
                      }
                    >
                      Remove
                    </Button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </Container>
    </MainLayout>
  );
};

export default Wishlist;