import {React,useState,useEffect} from 'react'
import axios from "axios";

const DataSharing=()=> {
    // const[name,setName]=useState("")
    const[storage,setStorage]=useState(
        {
            id:sessionStorage.getItem("id") ||"",
            name:sessionStorage.getItem("name") ||"",
            price:sessionStorage.getItem("price") ||"",
            desc:sessionStorage.getItem("desc") ||"",

        }
    )
    const handleChange=(e)=>{
        setStorage({...storage,[e.target.name]:e.target.value})
        sessionStorage.setItem(e.target.name,e.target.value)

    }
    const postData=()=>{
        axios.post('http://localhost:5000/addProduct/${storage.id}',storage)
    }
    useEffect(()=>{
        axios.get('http://localhost:5000/addProduct')
        .then(res=>console.log())
    })
  return (
    <div>
        <form>
            <label>ID:</label><input name="id" onChange={handleChange} value={storage.id} /> <br />
            <label>Name:</label><input name="email" onChange={handleChange} value={storage.name} /> <br />
            <label>Price:</label><input name="price" onChange={handleChange} value={storage.price} /> <br />
            <label>Desc:</label><input name="desc" onChange={handleChange} value={storage.desc} /> <br />
            <button type="submit">post</button>
      </form>
    </div>
  )
}

export default DataSharing
