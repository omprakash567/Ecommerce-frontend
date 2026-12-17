import React from "react";
import "./Girls.css";

function Girls({ girlsObj }) {
  return (
    <div className="productsContainer">
      {girlsObj.map((item) => (
        <div className="containerCard" key={item.id}>
          <img src={item.image} alt={item.name} className="image" />

          <h3>{item.name}</h3>

          <p>
            ₹{item.price}{" "}
            <strike>₹{item.strikePrice}</strike>
          </p>

          <button onClick={() => alert(item.name + " selected!")}>
            BUY NOW
          </button>
        </div>
      ))}
    </div>
  );

  
}

export default Girls;