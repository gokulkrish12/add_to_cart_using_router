import React from "react";

const Cart = ({ cart, setCart }) => {
  const updateQty = (id, delta) => {
    setCart(
      cart.map(i =>
        i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i
      )
    );
  };

  const remove = (id) => setCart(cart.filter(i => i.id !== id));

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = subtotal * 0.1;
  const total = subtotal - discount;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map(i => (
            <div key={i.id} className="flex justify-between items-center border-b py-3">
              <div>
                <h3 className="font-semibold">{i.title}</h3>
                <p>${i.price} x {i.quantity} = ${(i.price * i.quantity).toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQty(i.id, -1)} className="px-2 bg-gray-300">-</button>
                <span>{i.quantity}</span>
                <button onClick={() => updateQty(i.id, 1)} className="px-2 bg-gray-300">+</button>
                <button onClick={() => remove(i.id)} className="text-red-600 ml-4">Remove</button>
              </div>
            </div>
          ))}

          <div className="mt-6 text-right">
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Discount (10%): -${discount.toFixed(2)}</p>
            <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
