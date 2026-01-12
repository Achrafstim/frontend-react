import React from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import {
  FiHome,
  FiBox,
  FiDatabase,
  FiPlusCircle,
  FiShoppingCart,
} from "react-icons/fi";

export default function Navbar() {
  const { count } = useCart();

  return (
    <div className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <div className="brand-badge" />
          <div>Store</div>
          <span className="badge">⭐ 5.0</span>
        </div>

        <div className="nav-links">
          <NavLink to="/" end>
            <span className="nav-ico">
              <FiHome />
            </span>
            Home
          </NavLink>

          <NavLink to="/products">
            <span className="nav-ico">
              <FiBox />
            </span>
            Products
          </NavLink>

          <NavLink to="/warehouse">
            <span className="nav-ico">
              <FiDatabase />
            </span>
            Warehouse
          </NavLink>

          <NavLink to="/add">
            <span className="nav-ico">
              <FiPlusCircle />
            </span>
            Add
          </NavLink>

          <NavLink to="/cart">
            <span className="nav-ico">
              <FiShoppingCart />
            </span>
            Cart {count ? `(${count})` : ""}
          </NavLink>
        </div>
      </div>
    </div>
  );
}
