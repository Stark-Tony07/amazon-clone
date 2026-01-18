import React from "react";
import ProductCard from "../components/ProductCard";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <img
        className="home__banner"
        src="https://m.media-amazon.com/images/I/61DUO0NqyyL._SX3000_.jpg"
        alt="Amazon Banner"
      />

      <div className="home__products">
        <ProductCard
          title="Apple iPhone 14"
          price={79999}
          gst={18}
          image="https://m.media-amazon.com/images/I/61bK6PMOC3L._AC_SL1500_.jpg"
        />

        <ProductCard
          title="Samsung Smart TV"
          price={55999}
          gst={18}
          image="https://m.media-amazon.com/images/I/71RxCmvnrbL._AC_SL1500_.jpg"
        />

        <ProductCard
          title="Amazon Echo Dot"
          price={4499}
          gst={18}
          image="https://m.media-amazon.com/images/I/61Ia5nrW6NL._AC_SL1000_.jpg"
        />
      </div>
    </div>
  );
};

export default Home;
