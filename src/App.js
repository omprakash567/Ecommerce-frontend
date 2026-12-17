// import React, { useEffect } from "react";
// //import {  Routes, Route, data } from "react-router";
// //import "./App.css";

// // import Task1 from "./Task1";
// import axios from "axios"; 
// //import Layout_Task from "./Layout_Task";
// //import Home_Task from "./Task/Home_Task";
// //import About_Task from "./Task/About_Task";
// //import Skills_Task from "./Task/Skills_Task";
// //import Project_Task from "./Task/Project_Task";
// //import Contact_Task from "./Task/Contact_Task";
// //import Login_Task from "./Task/Login_Task";
// //import Accordian_Task from "./Task/Accordian_Task";

// function App() {
//   useEffect(()=>{
//     axios.get("http://localhost:5000/weather")


//     .then((res)=>{console.log(res)})
//   })
//   return (
//     // <Task1 />
//     <>
//     </>
   
//   );
// } 

// export default App;

// import Girls from "./Girls";
// import pinkSaree from"./image/pink-saree.jpg";
// import greensaree from"./image/green-saree.jpg";
// import kurti from"./image/kurti.jpg";
// import dress from"./image/dress.jpg";
// //import shoe from"./image/shoe.jpg";
// import chain from"./image/chain.jpg";
// import shoe2 from"./image/shoe2.jpg";
// import bag from"./image/bag.jpg";
// import bangle from"./image/bangle.jpg";



// const girlsObj = [
//   {
//     id: 1,
//     name: "Pink Silk Saree",
//     price: 2999,
//     strikePrice: 3999,
//     image: pinkSaree
//   },
//   {
//     id: 2,
//     name: "Green Chiffon Saree",
//     price: 1499,
//     strikePrice: 1999,
//     image: greensaree
//   },
//   {
//     id: 3,
//     name: "Traditional Kurti",
//     price: 899,
//     strikePrice: 1299,
//     image:kurti
//   },
//   {
//     id: 4,
//     name: "Floral Dress",
//     price: 1199,
//     strikePrice: 1599,
//     image:dress
//   },
//   {
//     id: 5,
//     name: " Traditional Shoe",
//     price: 900,
//     strikePrice: 1100,
//     image:shoe2
//   },
//   {
//     id: 6,
//     name: "bangle",
//     price: 999,
//     strikePrice: 1399,
//     image:bangle
//   },
//   {
//     id: 7,
//     name: "chain",
//     price: 2500,
//     strikePrice: 3000,
//     image:chain
//   },
//    {
//     id: 8,
//     name: "Bag",
//     price: 799,
//     strikePrice: 999,
//     image:bag
//    }

// ];

// function App() {
//   return (
//     <div>
//       <h1>Girls' Fashion </h1>
//       <Girls girlsObj={girlsObj} />
//     </div>
//   );
// }

// export default App;


// import { useState,useEffect } from "react";
// import axios from 'axios';
// import {  Routes, Route } from "react-router";
// import "./App.css";

// import Layout_Task from "./Task/Layout_Task";
// import Home_Task from "./Task/Home_Task";
// import About_Task from "./Task/About_Task";
// import Skills_Task from "./Task/Skills_Task";
// import Projects_Task from "./Task/Projects_Task";
// import Contact_Task from "./Task/Contact_Task";
// import Login_Task from "./Task/Login_Task";
// import Accordian_Task from "./Task/Accordian_Task";
// import As from "./As";
// import Box from "./Box";
// import React from'react';
// import React from "react";
// mport Parent from "./Parent";

// function App() {
//   const student = {
//     name: "Arun",
//     department: "MERN Stack"
//   };

//   return <Parent student={student} />;
// }
// i
// export default App;

// import UserList from "./UserList";
// // import UserCard from "./UserCard"
// import React from "react";
// function App() {
//   return (
//     <div>
//       <h1>User Directory</h1>
//       <UserList />
//     </div>
//   );
// }

// export default App;
//  

// import {React,useEffect} from 'react'
// import StudentList from"./StudentList"
// import StudentCard from"./StudentCard"
// import axios from"./axios"        

// function App() {
//   const [students, setStudents] = useState([]);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   useEffect(()=>{
//    axios.get("https://jsonplaceholder.typicode.com/users")
//       .then((res) => {
//         const fetchedStudents = res.data.map((user) => ({
//           name: name,
//           email:email,
//   })

//     const newStudent = {
//       name: name,
//       email: email
//     };

//     setStudents([...students, newStudent]);
//     setName('');
//     setAge('');
//     setError('');
//   };
// }
//   return (
//      <form onSubmit={handleAddStudent} className="student-form">
//         <input type="text" placeholder=" Username" value={name}  onChange={(e) => 
//         setname(e.target.name)}
//         />
//         <input type="text"placeholder="UserEmail"value={email} onChange={(e) => 
//         setAge(e.target.age)}
//         />
//         <button type="button" onClick={handleAddStudent}>Add Student
//         </button>
//         </form>
//   )
// }

// export default App


import React from 'react'
import Admin from './Admin'
import OrderTracking from './OrderTracking'
// import Register from './Register'
// import MongoData from './MongoData'
//  import DataSharing from './DataSharing'
//import "./Register.css";
function App() {
  return (
    <div>
      <Admin />
      <OrderTracking />
      {/* <Admin /> */}
      
      {/* <MongoData /> */}
      {/* <Register /> */}
      {/* <DataSharing /> */}
    </div>
  )
}
export default App