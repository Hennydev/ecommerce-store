import { CartContext } from "@/context/cartcontext";
import React, { useEffect, useState } from "react";

const CheckoutModal = ({ isOpen, onClose }: any) => {
  const context = React.useContext(CartContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const { cart } = context!;
  useEffect(() => {
    console.log(cart, "cart");
  }, [cart]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300
        ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[90%] max-w-md bg-white flex flex-col min-h-screen z-50 shadow-2xl
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Shipping details</h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Cart Items */}
        <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-140px)] flex flex-col items-center justify-start h-full ">
          <p className="text-gray-500 text-center mt-10">
            Enter your shipping details
          </p>
          <form className="w-full flex flex-col gap-4 mt-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Name"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Email"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              type="text"
              placeholder="Address"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="text"
              placeholder="Phone Number"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </form>
          <p className="text-gray-500 text-center mt-10">Order Summary</p>
          {cart.map((item: any) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b pb-3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 object-contain"
              />

              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>

              <p className="font-semibold">₦{item.price * item.quantity}</p>
            </div>
          ))}
          {cart.length > 0 && (
            <div className="w-full flex items-center justify-between mt-4 pt-4 ">
              <p className="text-right font-bold text-black text-lg px-4">
                Total:
              </p>
              <p className="text-right font-bold text-black text-lg px-4">
                Total: ₦
                {cart.reduce(
                  (sum: number, item: any) => sum + item.price * item.quantity,
                  0,
                )}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
        >
          Proceed to Payment
        </button>
      </div>
    </>
  );
};

export default CheckoutModal;
