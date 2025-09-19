import React, { useEffect, useState } from "react";
import CartItem from "../../component/CartItem";
import { useSelector} from "react-redux";
import { Link } from "react-router-dom";
import './style.css'

const Cart = () => {
  const [totalCart, setTotalCart] = useState(0);
  const cart = useSelector((state) => state.cart);
  console.log(cart);
  useEffect(() => {
    if (cart && cart.length > 0) {
      setTotalCart(cart.reduce((acc, curr) => acc + curr.price, 0));
    } else {
      setTotalCart(0);
    }
  }, [cart]);
  console.log(totalCart);
  return (
     <div
      className={`flex justify-center min-h-[100vh] transition-colors duration-500 ${
        cart && cart.length > 0 ? "bg-white" : "bg-[#00020f]"
      }`}>
      {cart && cart.length ? (
        <div className="min-h-[80vh]  grid md:grid-cols-2 lg:grid-cols-3  gap-10 max-w-6xl mx-auto mt-[60px]">
          <div className="flex flex-col gap-5 justify-center items-center p-3">
            {cart.map((cartItem) => (
              <CartItem key={cartItem.id} cartItem={cartItem}  />
            ))}
          </div>{" "}
          <div className="w-[800px]">
            <div className="flex flex-col justify-center items-end p-5 space-y-5 mt-1">
              <h1 className="font-bold text-3xl text-red-500">
                Your Cart Summary
              </h1>
              <p>
                <span className="text-gray-800 text-xl font-bold">Total Items</span>
                <span> :{cart.length}</span>
              </p>
              <p>
                <span className="text-gray-800 text-xl  font-bold">Total Amount</span>
                <span> :${totalCart}</span>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-[80vh] flex flex-col justify-center items-center font-bold text-gray-800 text-xl mb-2 ">
          <h1 className="font-semibold text-5xl text-white/75">Your Cart is Empty</h1>
          <Link to="/">
            <div className="btn">
              Shop Now
            </div>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
