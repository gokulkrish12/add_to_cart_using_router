import React, { useEffect, useState } from "react";

const Products = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(setProducts);
  }, []);

  const addToCart = (product) => {
    if (cart.find(i => i.id === product.id)) return;
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(i => i.id !== id));
  };

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map(p => {
        const inCart = cart.find(i => i.id === p.id);
        return (
          <div key={p.id} className="border p-4 rounded flex flex-col">
            <img src={p.image} className="h-40 object-contain mb-3" />
            <h2 className="font-semibold text-sm mb-1">{p.title}</h2>
            <p className="text-xs mb-2 line-clamp-2">{p.description}</p>
            <p className="font-bold mb-3">${p.price}</p>

            {inCart ? (
              <button onClick={() => removeFromCart(p.id)} className="mt-auto bg-red-600 text-white py-2 rounded">
                Remove from Cart
              </button>
            ) : (
              <button onClick={() => addToCart(p)} className="mt-auto bg-blue-600 text-white py-2 rounded">
                Add to Cart
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Products;
