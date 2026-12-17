// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./OrderTracking.css";
// //import OrderTimeline from "./OrderTimeline";
// const OrderTracking = () => {
//   const [data, setData] = useState([]);
//   const [search, setSearch] = useState("");
//   useEffect(() => {
//     axios
//      .get("http://localhost:5000/")
//       .then((res) => {
//         setData(res.data);
//       })
//       .catch((err) => {
//         console.log("Error fetching data:", err);
//       });
//   }, []);
//   const filteredValue = data.filter((item) =>
//     item.orderId.toString().includes(search)
//   );
//   return (
//     <>
//       <h1 className="main-heading">
//         Flipkart
//       </h1>
//       <div className="search-section">
//         <input type="text"placeholder="Enter Your Order ID"value={search}
//           onChange={(e) => setSearch(e.target.value)}/>
//         <h3>Track Your Order</h3>
//       </div>
//       <div className="orders-list">
//         {filteredValue.length > 0 ? (
//           filteredValue.map((i) => (
//             <div className="order-container" key={i.orderId}>
//               <div className="order-details">
//                 <h2>Order Details</h2>
//                 <img src={i.orderImage} alt={i["order product"]}
//                   className="product-image"/>
//                 <p>
//                   <strong>Product:</strong> {i["order product"]}
//                 </p>
//                 <p>
//                   <strong>Order ID:</strong> {i.orderId}
//                 </p>
//                 <p>
//                   <strong>Customer:</strong> {i.ordername}
//                 </p>
//                 <p>
//                   <strong>Location:</strong> {i.orderLocation}
//                 </p>
//                 <p>
//                   <strong>Price:</strong> ${i.orderPrice}
//                 </p>
//                 <p>
//                   <strong>Payment:</strong> ${i.orderPayment}
//                 </p>
//                 <p>
//                   <strong>Status:</strong> {i.orderStatus}
//                 </p>
//               </div>
//               <div className="tracking-details">
//                 <h2>Order Tracking</h2>
//                 {/* <OrderTimeline order={i} /> */}
//               </div>
//             </div>
//           ))
//         ) : (
//           <h3 className="no-order">
//             No Order Found
//           </h3>
//         )}
//       </div>
//     </>
//   );
// };
// export default OrderTracking

// import React, { useState } from "react";
// import axios from "axios";

// function OrderTracking() {
//   const [id, setId] = useState("");
//   const [order, setOrder] = useState(null);
//   const trackOrder = () => {
//     axios.get(`http://localhost:5000/track/${id}`)
//       .then(res => setOrder(res.data))
//       .catch(() => {
//         setOrder(null);
//         alert("Order Not Found");
//       });
//   };
//   return (
//     <div>
//       <h2>Order Tracking</h2>
//       <input placeholder="Enter Order ID"value={id}
//         onChange={e => setId(e.target.value)}/>
//       <button onClick={trackOrder}>Track</button>
//       {order && (
//         <div>
//           <h3>Order Details</h3>
//           <p>Order ID: {order.orderId}</p>
//           <p>Product: {order.productName}</p>
//           <p>Status: {order.status}</p>
//         </div>
//       )}
//     </div>
//   );
// }
// export default OrderTracking;

import React, { useState, useEffect } from "react";
import axios from "axios";
function OrderTracking() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    axios.get("http://localhost:5000/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);
  const filtered = orders.filter((item) =>
    item.orderId?.toLowerCase().includes(search.toLowerCase())
  );
  const steps = ["Order Placed", "Shipped", "Out for Delivery", "Delivered"];
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Track Your Order</h2>
      <input type="text"placeholder="Search by Order ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "250px", marginBottom: "20px" }}/>
      {filtered.map((item) => {
        const currentStep = steps.indexOf(item.status);
        return (
          <div
            key={item._id}
            style={{ border: "1px solid #ccc", padding: "20px", marginBottom: "15px", borderRadius: "6px" }}>
            <h3>Order ID: {item.orderId}</h3>
            <p>Customer: {item.customerName}</p>
            <p style={{ marginBottom: "25px" }}>Product: {item.productName}</p>
            <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
              {steps.map((step, index) => {
                const isCompleted = index <= currentStep;
                const isLineBlue = index < currentStep;
                return (
                  <div key={step}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, position: "relative" }}>
                    {index < steps.length - 1 && (
                      <div style={{
                        position: "absolute",
                          top: "14px",
                          left: "50%",
                          width: "100%",
                          height: "4px",
                          backgroundColor: isLineBlue ? "#1976d2" : "#ddd",
                          zIndex: 0
                        }}/>
                    )}
                    <div style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        backgroundColor: isCompleted ? "#1976d2" : "#fff",
                        border: isCompleted ? "2px solid #1976d2" : "2px solid #ccc",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                        zIndex: 1
                      }}>
                      {isCompleted ? "✓" : ""}
                    </div>
                    <span
                      style={{
                        marginTop: "8px",
                        fontSize: "13px",
                        fontWeight: index === currentStep ? "bold" : "normal",
                        color: isCompleted ? "#000" : "#888"
                      }}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default OrderTracking;