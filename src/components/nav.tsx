import { CartContext } from '@/context/cartcontext';
import Link from 'next/link';
import React, { useContext, useState } from 'react'
import Modal from './drawer';

const Nav = () => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [showCart, setShowCart] = useState<boolean>(false);
    const context = useContext(CartContext);
    const { cart } = context!;
  return (
    <div className="w-full bg-white dark:bg-zinc-900">
      <nav className="md:w-8xl w-[95%] mx-auto md:h-24 flex items-center justify-between md:px-6 bg-white dark:bg-zinc-900">
        <div className="flex items-center  font-semibold">
          <img
            src="/next.svg"
            alt="logo"
            className=" w-12 h-12 inline-block mr-2"
          />
          <h1 className="inline-block">Shopping</h1>
        </div>

        <div className="md:flex hidden space-x-8 font-semibold">
          <Link href="/" className="inline-block">
            Home
          </Link>
          <Link href="/product" className="inline-block">
            Product
          </Link>
          <Link href="/offers" className="inline-block">
            Offers
          </Link>
          <Link href="#contact" className="inline-block">
            Contact Us
          </Link>
        </div>

        {isMenuOpen ? (
          <div className="md:hidden" onClick={() => setIsMenuOpen(false)}>
            <img
              src="asset/close.svg"
              alt="menu"
              className="w-6 h-6 inline-block cursor-pointer"
            />
          </div>
        ) : (
          <div className="md:hidden flex items-center justify-center space-x-4">
            <div>
              <h1 className="inline-block">Log In</h1>
            </div>
            <div
              className="relative cursor-pointer"
              onClick={() => {
                setShowCart(!showCart);
              }}

            >
              <img
                src="/asset/cart.svg"
                alt="cart"
                className="w-6 h-6 inline-block mr-2"
              />

              <p className="inline-block  text-black absolute -top-2 right-0 text-xs flex items-center justify-center">
                {cart.length}
              </p>
            </div>
            <img
              src="/asset/menu.svg"
              alt="menu"
              className="w-6 h-6 inline-block cursor-pointer"
            />
          </div>
        )}
        <div className="md:flex hidden items-center font-semibold space-x-8">
          <div>
            <img
              src="/asset/login.svg"
              alt="login"
              className="w-6 h-6 inline-block mr-2"
            />
            <h1 className="inline-block">Log In</h1>
          </div>
          <div
            onClick={() => {
              setShowCart(true);
            }}
            className="cursor-pointer  relative"
          >
            <img
              src="/asset/cart.svg"
              alt="cart"
              className="w-6 h-6 inline-block mr-2"
            />


              <p className="inline-block text-black absolute -top-4 right-1 dark:text-white  flex items-center justify-center">
                {cart.length}
              </p>

          </div>
        </div>
      </nav>
      {isMenuOpen && (
        <div className=" w-full bg-white dark:bg-zinc-900 flex shadow-sm flex-col items-center justify-center space-y-4 py-4 md:hidden">
          <h1 className="inline-block">Home</h1>
          <h1 className="inline-block">Product</h1>
          <h1 className="inline-block">Offers</h1>
          <h1 className="inline-block">Contact Us</h1>
        </div>
      )}
      {showCart && (
        <div className="w-full px-4 py-4 bg-white dark:bg-zinc-900 flex shadow-sm flex-col items-center justify-start space-y-4 md:hidden">
          <h1 className="inline-block">Cart</h1>
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 w-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <h2 className="text-sm font-semibold">{item.title}</h2>
                  <p className="text-xs text-gray-500">${item.price}</p>
                  <p className="text-xs text-gray-500">
                    Quantity: {item.quantity}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
      <Modal isOpen={showCart} onClose={() => setShowCart(false)} />
    </div>
  );
}

export default Nav