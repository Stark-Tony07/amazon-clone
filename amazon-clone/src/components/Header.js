import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <nav className="header">
      <img
        className="header__logo"
        src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
        alt="Amazon"
      />

      <input
        type="text"
        className="header__search"
        placeholder="Search Amazon"
      />

      <div className="header__links">
        <div>
          <span>Hello, Guest</span>
          <strong>Sign In</strong>
        </div>
        <div>
          <span>Returns</span>
          <strong>& Orders</strong>
        </div>
        <div>
          <span>Your</span>
          <strong>Cart</strong>
        </div>
      </div>
    </nav>
  );
};

export default Header;
