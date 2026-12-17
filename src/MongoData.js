import {useState,React,useEffect} from 'react'
import axios from 'axios'
import {Button} from '@mui/material'

const MongoData = () => {
    const [name,setName] = useState({name:"",email:"",pass:"",status:""})    // const [search,setSearch] = useState('')
    const[userData,setUserData]=useState([])
    useEffect(()=>{
      axios.get('http://localhost:5000/add')
      .then(res=>setUserData(res.data))
      .catch((err)=>{
        console.log(err.message)
      })
    },[])
    console.log(userData[0])
    const checkLogin=()=>{
      if(userData[0].pass === 1234){
        console.log("success")
      }
      else{
        console.log("error passed")
      }
    }
    const handleChange = (e) => {
      setName({...name,[e.target.name]: e.target.value })
      console.log(name)
    }
  //   const addItem = async() => {
  //        const res=await axios.post('http://localhost:5000/add',name)
  //       //  axios.post('http//localhost:5000/add',{search})
  //       //  axios.post('http//localhost:5000/add',{game})
  //       console.log("Saved:", res.data);
  //   }
    return (
    <>
    <div>
      ID:<input type="number" onChange={handleChange} name="stud_id" />
      Name:<input onChange={handleChange} name="name"/>
      Email:<input onChange={handleChange} name="email"/>
      Password:<input onChange={handleChange} name="pass"/> 
      status:<input  onChange={handleChange} name="status" />
        {/* Age<input onChange={handleChange} data="age"/>
        Gender<input onChange={handleChange} data="gender"/> 
        Phone<input onChange={handleChange} data="phone"/>  */}
        </div>
        <Button onClick={checkLogin}>POST</Button>
        {/* <Button onClick={addNew}>POST</Button>
        <Button onClick={addOne}>POST</Button> */}        
    </>
  )
}

export default MongoData