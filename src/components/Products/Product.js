import React from "react";
import "./Product.css";

import vegBiriyani from "../images/Veg Biriyani.jpg";
import paneer from "../images/Panner Buttermasala.jpg";
import chickenBiriyani from "../images/Chicken Biriyani.jpg";
import burger from "../images/Chicken Burger.jpg";
import vegPizza from "../images/Veg Pizza.jpg";
import chickenPizza from "../images/Chicken Pizza.jpg";
import friedRice from "../images/Fried Rice.jpg";
import grilledChicken from "../images/Grilled Chicken.jpg";

function Product() {
  return (
    <div className="products">

      <h1>Restaurant Menu</h1>

      <div className="product-container">

        <div className="card">
          <img src={vegBiriyani} alt="Veg Biriyani" />
          <h2>Veg Biriyani</h2>
          <p>Price: ₹180</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src={paneer} alt="Paneer Butter Masala" />
          <h2>Paneer Buttermasala</h2>
          <p>Price: ₹220</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src={chickenBiriyani} alt="Chicken Biriyani" />
          <h2>Chicken Biriyani</h2>
          <p>Price: ₹260</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src={burger} alt="Chicken Burger" />
          <h2>Chicken Burger</h2>
          <p>Price: ₹150</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src={vegPizza} alt="Veg Pizza" />
          <h2>Veg Pizza</h2>
          <p>Price: ₹200</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src={chickenPizza} alt="Chicken Pizza" />
          <h2>Chicken Pizza</h2>
          <p>Price: ₹280</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src={friedRice} alt="Fried Rice" />
          <h2>Fried Rice</h2>
          <p>Price: ₹170</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src={grilledChicken} alt="Grilled Chicken" />
          <h2>Grilled Chicken</h2>
          <p>Price: ₹320</p>
          <button>Add to Cart</button>
        </div>

      </div>

    </div>
  );
}

export default Product;