import { CartContext } from "@/context/cartcontext";
import React, { SubmitEvent, useEffect, useState } from "react";
import CheckoutModal from "./checkoutdrawer";
import Script from "next/script";
import { useRouter } from "next/router";
import CartSkeleton from "./skeleton/cartskeleton";


const Modal = ({ isOpen, onClose }: any) => {
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [loading, setLaoding] = useState<boolean>(true);
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const context = React.useContext(CartContext);
  const { cart , decrementQty, incrementQty} = context!;
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      (setLaoding(false), 1500);
    });
  }, []);



  const handleCheckout = () => {
    setOpen(true);
  };
const proceedToPayment = (e:SubmitEvent) => {
  e.preventDefault()
    const form = e.target as HTMLFormElement;
  if (!name || !email || !address || !phone) {
    alert("Please fill in all the shipping details before payment.");
    return;
  }

  if (!window.PaystackPop) {
    alert("Payment gateway not loaded. Please refresh.");
    return;
  }

  const total = cart.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0,
  );
 const amountInKobo =Math.floor(total *100)

  const handler = window.PaystackPop.setup({
    key: "pk_test_7d44888e98f5c9d72c62ba60f3875c16dbf655a6",
    email: email,
    amount: amountInKobo,
    currency: "NGN",
    form:form,

    callback: function (response: any) {
      alert("Payment successful! Ref: " + response.reference);

      localStorage.removeItem("cart");

      window.location.href = "/success";
      console.log("Key:", "pk_test_7d44888e98f5c9d72c62ba60f3875c16dbf655a6");
    },

    onClose: function () {
      alert("Payment window closed.");
    },
  });

  handler.openIframe();

  setOpen(false);
};


  //   const buildWhatsAppMessage = (cart: any[]) => {
  //     if (cart.length === 0) return "Hi, I would like to place an order.";

  //     let message = "Hi, I would like to place an order:\n";
  //     cart.forEach((item, index) => {
  //       message += `${index + 1}. ${item.name} x${item.qty} - ₦${item.price * item.qty}\n`;
  //     });

  //     const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  //     message += `Total: ₦${total}`;

  //     return encodeURIComponent(message);
  //   };
  //   const handleCheckout = () => {
  //     const whatsappMessage = buildWhatsAppMessage(cart);
  //     const whatsappLink = `https://wa.me/2348130935623?text=${whatsappMessage}`;
  //     window.open(whatsappLink, "_blank");
  //     clearCart();
  //     // const confirmClear = window.confirm(
  //     //   "After sending the message on WhatsApp, click OK to clear your cart.",
  //     // );
  //     // if (confirmClear) {
  //     //   clearCart();
  //     //  sessionStorage.removeItem("cart");
  //     //  window.location.reload();
  //     // }
  //   };
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity duration-300
        ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />
      {/* Load Paystack script */}

      <Script src="https://js.paystack.co/v1/inline.js" strategy="lazyOnload" />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[90%] max-w-md bg-white flex flex-col min-h-screen z-50 shadow-2xl
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {open ? (
          <>
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <div
                className="flex items-center gap-4 cursor-pointer"
                onClick={() => setOpen(false)}
              >
                <img
                  src="/asset/back.svg"
                  alt="back"
                  className="w-4 h-4 object-contain"
                />

                <h2 className="text-lg font-semibold">Shipping details</h2>
              </div>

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
              <form
                onSubmit={proceedToPayment}
                className="w-full flex flex-col gap-4 mt-4"
              >
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="Name"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="text"
                  placeholder="Phone Number"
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

                <div className="flex items-center justify-center">
                  <p className="text-gray-500 text-center mt-10 leading-tight border-b  ">
                    Order Summary
                  </p>
                </div>

                {cart.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex justify-between w-full items-center"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <p className="text-sm text-gray-500">{item.quantity}</p>
                      <p className="text-sm text-gray-500"> X </p>
                      <p className="text-sm text-gray-500">{item.title}</p>
                    </div>

                    <p className="text-sm text-gray-500">
                      ₦{item.price * item.quantity}
                    </p>
                    {/* <div className="flex items-center justify-end ">
                      <button
                        onClick={() => incrementQty(item.id)}
                        className="font-semibold text-2xl"
                      >
                        +
                      </button>
                      <button
                        onClick={() => decrementQty(item.id)}
                        className="font-semibold text-2xl"
                      >
                        -
                      </button>
                    </div> */}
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
                        (sum: number, item: any) =>
                          Math.floor(sum + item.price * item.quantity),
                        0,
                      )}
                    </p>
                  </div>
                )}
                <button
                  type="submit"
                  // onClick={proceedToPayment}
                  className="w-[90%] mx-auto bg-black  mb-4 text-white py-3 rounded-xl hover:bg-gray-800 transition"
                >
                  Pay Now
                </button>
              </form>
            </div>

            {/* Footer */}
          </>
        ) : loading ? (
          <CartSkeleton />
        ) : (
          <>
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-semibold">Your Cart</h2>

              <button
                onClick={onClose}
                className="text-gray-500 hover:text-black text-2xl"
              >
                ✕
              </button>
            </div>

            {/* Cart Items */}
            <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-140px)] flex flex-col items-center justify-start h-full ">
              {cart.length === 0 ? (
                <div className="w-full flex items-center justify-center h-full">
                  <p className="text-gray-500 text-center mt-10">
                    Your cart is empty
                  </p>
                </div>
              ) : (
                cart.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex justify-between w-full items-center border-b pb-3"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-contain"
                      />

                      <div className="">
                        <p className="font-medium">{item.title}</p>
                        <div className="flex items-center space-x-4">
                          <p className="text-sm text-gray-500">
                            Qty: {item.quantity}
                          </p>
                          <div className="flex items-center space-x-4 justify-end bg-white/40 rounded-2xl   ">
                            <button
                              onClick={() => incrementQty(item.id)}
                              className=" text-gray-500 text-lg"
                            >
                              +
                            </button>
                            <button
                              onClick={() => decrementQty(item.id)}
                              className="text-lg text-gray-500"
                            >
                              -
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="font-semibold">
                      ₦{Math.floor(item.price * item.quantity)}
                    </p>
                  </div>
                ))
              )}
              {cart.length > 0 && (
                <div className="w-full flex items-center justify-between mt-4 pt-4 ">
                  <p className="text-right font-bold text-black text-lg px-4">
                    Total:
                  </p>
                  <p className="text-right font-bold text-black text-lg px-4">
                    Total: ₦
                    {cart.reduce(
                      (sum: number, item: any) =>
                        Math.floor(sum + item.price * item.quantity),
                      0,
                    )}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="absolute bottom-0 w-full p-4 border-t bg-white">
                <button
                  onClick={handleCheckout}
                  className="w-full bg-black text-white py-3 rounded-xl
            hover:bg-gray-800 transition"
                >
                  Checkout
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default Modal;
