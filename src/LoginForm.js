import {React,useState} from 'react'
import './ModalBox.css'
function LoginForm() {
  const[username,setUsername]=useState("");
  const[password,setPassword]=useState("");
  const[error,setError]=useState(
      {
    Username:"",
    Password:""
      })

      //  const[error,setError]=useState(
      //     {
      //   usernameError:"",
      //   passwordError:"",
      // })  
      function change(event){
    setUsername(
      {
      ...username,
      [event.target.name]:event.target.username
      }
    )
  }
    function handleSubmit(event){
    event.preventDefault();
    if(username ==""){
      setError({
        ...error,usernameError:"Field is required *"
      })
    }
    else if(username.length<3){
      alert("name should be more than 3 letters")
    }
  }
  return (
    <div>
       <form onSubmit={handleSubmit}>
       <input type="text" placeholder="Name" name="name" onChange={change}/><br />
       <input type="text" placeholder="Password" password="password"/><br></br>
       <button>Submit</button>
       </form>
    </div>
  )
  
}

export default LoginForm
