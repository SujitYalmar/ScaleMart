import { useDispatch, useSelector } from "react-redux";

import MainLayout from "@/components/layout/MainLayout";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "@/redux/slices/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <MainLayout>
      <Container>

        <div className="py-12">

          <h1 className="mb-8 text-4xl font-bold">
            New Shopping Cart
          </h1>

          {items.length === 0 ? (
            <div className="rounded-xl border p-12 text-center">

              <h2 className="text-2xl font-semibold">
                Your Cart is Empty
              </h2>

            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-3">

              {/* Left */}

              <div className="space-y-5 lg:col-span-2">

                {items.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border p-5"
                  >

                    <div className="flex gap-5">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 rounded-lg object-cover"
                      />

                      <div>

                        <h2 className="text-xl font-bold">
                          {item.name}
                        </h2>

                        <p className="text-gray-500">
                          ₹{item.price}
                        </p>

                        <button
                          className="mt-3 text-red-600"
                          onClick={() =>
                            dispatch(removeFromCart(item.id))
                          }
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                    <div className="flex items-center gap-4">

                      <button
                        className="h-9 w-9 rounded bg-gray-200"
                        onClick={() =>
                          dispatch(
                            decreaseQuantity(item.id)
                          )
                        }
                      >
                        -
                      </button>

                      <span className="text-lg">
                        {item.quantity}
                      </span>

                      <button
                        className="h-9 w-9 rounded bg-gray-200"
                        onClick={() =>
                          dispatch(
                            increaseQuantity(item.id)
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>

                ))}

              </div>

              {/* Right */}

              <div className="rounded-xl border p-6">

                <h2 className="mb-6 text-2xl font-bold">
                  Order Summary
                </h2>

                <div className="flex justify-between">

                  <span>Subtotal</span>

                  <span>
                    ₹{subtotal}
                  </span>

                </div>

                <div className="mt-4 flex justify-between">

                  <span>Delivery</span>

                  <span>₹40</span>

                </div>

                <hr className="my-5" />

                <div className="flex justify-between text-xl font-bold">

                  <span>Total</span>

                  <span>
                    ₹{subtotal + 40}
                  </span>

                </div>

                <Button className="mt-8 w-full">
                  Checkout
                </Button>

                <Button
                  variant="danger"
                  className="mt-4 w-full"
                  onClick={() => dispatch(clearCart())}
                >
                  Clear Cart
                </Button>

              </div>

            </div>
          )}

        </div>

      </Container>
    </MainLayout>
  );
};

export default Cart;