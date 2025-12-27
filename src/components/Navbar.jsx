import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ cartCount }) => (
  <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between">
    <Link to="/" className="font-bold text-xl">Store</Link>
    <Link to="/cart" className="bg-white text-blue-600 px-4 py-2 rounded">
      Cart ({cartCount})
    </Link>
  </nav>
);

export default Navbar;
