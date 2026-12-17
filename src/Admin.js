// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {Button} from '@mui/material'

// const Admin = () => {
//   const [orders, setOrders] = useState([]);
//   const [searchOrderId, setSearchOrderId] = useState("");
//   const [searchOrderName, setSearchOrderName] = useState("");
//   const [searchCustomerName, setSearchCustomerName] = useState("");
//   const [searchProductId, setSearchProductId] = useState("");

//   useEffect(() => {
//     axios.get("http://localhost:3000")
//       .then((res) => {
//         setOrders(res.data);
//       })
//       .catch((err) => console.log(err));
//   }, []);
//   return (
//     <div className="MainContainer">
//       <h1>Ecommerce</h1>
//      Order id: <input type="text" placeholder="Enter Order ID"value={searchOrderId}
//         onChange={(e) => setSearchOrderId(e.target.value)}/> <div/> <div/>
//       Product Name:<input type="text"placeholder="Enter Order Name"value={searchOrderName}
//         onChange={(e) => setSearchOrderName(e.target.value)} /> <div />
//       Customer Id:<input type="text"placeholder="Enter Customer id" value={searchCustomerName}
//         onChange={(e) => setSearchCustomerName(e.target.value)}/> <div />
//       Payment:<input type="text"placeholder=" Payment mathod"value={searchProductId}
//         onChange={(e) => setSearchProductId(e.target.value)}/> <div />
//          <Button onClick>POST</Button>
//     </div>
//   );
// };

//  export default Admin;

import React, { useState, useEffect } from "react";
import axios from "axios";
function Admin() {
  const [orders, setOrders] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [productName, setProductName] = useState("");
  const getOrders = () => {
    axios.get("http://localhost:5000/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  };
  useEffect(() => {
    getOrders();
  }, []);
  const addOrder = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/orders", { orderId, customerName, productName })
      .then(() => {
        setOrderId("");
        setCustomerName("");
        setProductName("");
        getOrders(); 
      })
      .catch((err) => alert("Error: " + err.message));
  };
  const updateStatus = (id, status) => {
    axios.put(`http://localhost:5000/orders/${id}`, { status })
      .then(() => getOrders())
      .catch((err) => alert("Error: " + err.message));
  };
  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>
      <form onSubmit={addOrder} style={{ marginBottom: "20px" }}>
        <input type="text"placeholder="Order ID (e.g., ORD101)"value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          required style={{ marginRight: "10px", padding: "8px" }}/>
        <input type="text"placeholder="Customer Name"value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required style={{ marginRight: "10px", padding: "8px" }}/>
        <input type="text"
          placeholder="Product Name"value={productName}
          onChange={(e) => setProductName(e.target.value)}
          required style={{ marginRight: "10px", padding: "8px" }}/>
        <button type="submit" style={{ padding: "8px 15px" }}>Add Order</button>
      </form>
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Status</th>
            <th>Change Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((item) => (
            <tr key={item._id}>
              <td>{item.orderId}</td>
              <td>{item.customerName}</td>
              <td>{item.productName}</td>
              <td>{item.status}</td>
              <td>
                <select value={item.status}onChange={(e) => updateStatus(item._id, e.target.value)}>
                  <option value="Order Placed">Order Placed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;