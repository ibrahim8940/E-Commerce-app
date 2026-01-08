import React from "react";
import { useCart } from "../context/useCart";
import { useNavigate } from "react-router-dom";
import {
  Handbag,
  Minus,
  Motorbike,
  NotebookText,
  Plus,
  Trash2,
} from "lucide-react";
import { useUser } from "@clerk/clerk-react";
import emptyCart from "../animation/download.png";

const Cart = () => {
  const { cartItem, increaseQty, decreaseQty, removeItem } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();

  const totalPrice = cartItem.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="mt-10 max-w-6xl mx-auto px-4 mb-10">
      {cartItem.length > 0 ? (
        <>
          <h1 className="font-bold text-2xl mb-6">
            My Cart ({cartItem.length})
          </h1>

          {/* CART ITEMS */}
          <div className="space-y-4">
            {cartItem.map((item) => (
              <div
                key={item.id}
                className="bg-gray-100 p-4 rounded-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                {/* PRODUCT INFO */}
                <div className="flex gap-4 items-center">
                  <img
                    src={item.images}
                    alt={item.title}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-md object-cover"
                  />
                  <div>
                    <h1 className="text-sm sm:text-base font-medium line-clamp-2">
                      {item.title}
                    </h1>
                    <p className="text-red-500 font-semibold">${item.price}</p>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex items-center justify-between sm:justify-end gap-4">
                  {/* QTY */}
                  <div className="bg-red-500 text-white flex items-center gap-3 px-3 py-2 rounded-md font-bold">
                    <button onClick={() => decreaseQty(item.id)}>
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.id)}>
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* DELETE */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 rounded-full hover:bg-white transition"
                  >
                    <Trash2 className="text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
            {/* DELIVERY INFO */}
            <div className="bg-gray-100 rounded-md p-6 space-y-4">
              <h1 className="font-bold text-xl">Delivery Info</h1>

              <input
                type="text"
                value={user?.fullName || ""}
                placeholder="Full Name"
                className="p-2 rounded-md w-full"
              />

              <input
                type="text"
                placeholder="Address"
                className="p-2 rounded-md w-full"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="State"
                  className="p-2 rounded-md w-full"
                />
                <input
                  type="text"
                  placeholder="Post Code"
                  className="p-2 rounded-md w-full"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Country"
                  className="p-2 rounded-md w-full"
                />
                <input
                  type="text"
                  placeholder="Phone No"
                  className="p-2 rounded-md w-full"
                />
              </div>

              <button className="bg-red-500 text-white py-2 rounded-md w-full">
                Submit
              </button>

              <p className="text-center text-gray-500">— OR —</p>

              <button className="bg-red-500 text-white py-2 rounded-md w-full">
                Detect Location
              </button>
            </div>

            {/* BILL DETAILS */}
            <div className="bg-gray-100 rounded-xl p-6 space-y-4 h-max">
              <h1 className="font-bold text-xl">Bill Details</h1>

              <div className="flex justify-between">
                <span className="flex items-center gap-2">
                  <NotebookText size={18} /> Items Total
                </span>
                <span>${totalPrice}</span>
              </div>

              <div className="flex justify-between">
                <span className="flex items-center gap-2">
                  <Motorbike size={18} /> Delivery
                </span>
                <span className="text-red-500">
                  <del className="text-gray-500 mr-1">$25</del>Free
                </span>
              </div>

              <div className="flex justify-between">
                <span className="flex items-center gap-2">
                  <Handbag size={18} /> Handling
                </span>
                <span>$5</span>
              </div>

              <hr />

              <div className="flex justify-between font-semibold text-lg">
                <span>Grand Total</span>
                <span>${totalPrice + 5}</span>
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Promo Code"
                  className="p-2 rounded-md w-full"
                />
                <button className="border px-4 rounded-md">Apply</button>
              </div>

              <button className="bg-red-500 text-white py-2 rounded-md w-full">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      ) : (
        /* EMPTY CART */
        <div className="flex flex-col items-center justify-center h-100 gap-4">
          <h1 className="text-red-500 font-bold text-xl">
            Oh no! Your Cart is Empty
          </h1>
          <img src={emptyCart} alt="Empty Cart" className="w-64 sm:w-80" />
          <button
            onClick={() => navigate("/products")}
            className="bg-red-500 text-white px-4 py-2 rounded-md"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
