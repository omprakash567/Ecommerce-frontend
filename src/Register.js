// import { Button } from '@mui/material'
import React from 'react'
function Register() {
  return (
    <div>
        <form>
        <h1>College Registration form</h1><br /><br />
        <div>
        Name:<input type='text' placeholder= "Enter your name"/><br /><br />
        
        </div>
        Email Id:<input type='text'placeholder="Enter your mail id" /><br /><br />
        <div>
        Password:<input type='text' placeholder="Enter your password" /><br /><br />
        </div >
        <div>
        <label for='dob'>Date of Birth:</label>
        <input type="date" /><br /><br />
        </div>
          <label>Gender:</label>
        <select>
        <label for="Gender">Gender</label>
        <option value='disabled'>please select</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        </select><br /><br />
        <div>
          <label>Department:</label>
        <select>
          <label for="Department">Department</label>
          <option value='disabled'>Select department</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="AIML">AIML</option>
          <option value="AIDS">AIDS</option>
          <option value="AIDS">CSBS</option>
          <option value="AIDS">ECE</option>
          <option value="AIDS">VLSI</option>
          <option value="AIDS">MECHANICAL</option>
          <option value="AIDS">CIVIL</option>
        </select><br /><br />
        </div>
        <div>
        Age:<input type='text' placeholder="Enter your age" /><br /><br />
        </div>
        <div>
            Phone:<input type='text' placeholder="Enter your phone number" /><br /><br />
        </div>
        Address:<input type='text' placeholder="Enter your address" /><br /><br />
        </form>
        <button type="submit">Submit</button><br /><br />
    </div>
  )
}

export default Register
