import { useState } from "react";
import "./index.css";

const bottleColorsList = [
  "black",
  "white",
  "navy",
  "darkgreen",
  "maroon",
  "skyblue",
  "beige",
  "grey",
];

function OrderPage() {
  const [orderDetails, setOrderDetails] = useState({
    name: "",
    email: "",
    mobileNumber: "",
    quantity: 1,
  });
  const [bottleColor, setBottleColor] = useState("black");

  const chagneName = (event) => {
    setOrderDetails({ ...orderDetails, name: event.target.value });
  };

  const changeEmail = (event) => {
    setOrderDetails({ ...orderDetails, email: event.target.value });
  };

  const changeMobileNumber = (event) => {
    setOrderDetails({ ...orderDetails, mobileNumber: event.target.value });
  };

  const changeQuantity = (event) => {
    setOrderDetails({ ...orderDetails, quantity: event.target.value });
  };

  const placeOrder = (event) => {
    event.preventDefault();

    if (orderDetails.name && orderDetails.email && orderDetails.mobileNumber) {
      alert(
        `Order placed successfully!\nName: ${orderDetails.name}\nEmail: ${orderDetails.email}\nMobile Number: ${orderDetails.mobileNumber}\nQuantity: ${orderDetails.quantity}\nBottle Color: ${bottleColor}`,
      );
    } else {
      alert("Please fill in all required fields.");
    }
  };

  return (
    <div className="order-section">
      <form className="order-form" onSubmit={placeOrder}>
        <h1>Place Your Order</h1>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={orderDetails.name}
          onChange={chagneName}
        />
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={orderDetails.email}
          onChange={changeEmail}
        />
        <label htmlFor="mobileNumber">Mobile Number:</label>
        <input
          type="tel"
          id="mobileNumber"
          name="mobileNumber"
          value={orderDetails.mobileNumber}
          onChange={changeMobileNumber}
        />
        <label htmlFor="quantity">Quantity:</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          min="1"
          value={orderDetails.quantity}
          onChange={changeQuantity}
        />
        <button type="submit">Submit Order</button>
      </form>
      <div className="bottle-section">
        <img
          src={`/assets/bottles/${bottleColor}.png`}
          alt="Water Bottle"
          className="bottle-order"
        />
        <ul className="color-options-order">
          {bottleColorsList.map((color) => (
            <li
              key={color}
              className={`bottle-color ${color === bottleColor ? "active" : ""}`}
              style={{ backgroundColor: color }}
              onClick={() => {
                setBottleColor(color);
              }}
            ></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default OrderPage;
