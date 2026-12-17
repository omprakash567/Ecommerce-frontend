import React from 'react'
import FormControl from '@mui/material/FormControl'
import TextField from '@mui/material/TextField'
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
const Hell = () => {
  return (
    <div>
      <TextField id="outlined-basic" label="EMAIL" variant="outlined" /><br/>
<TextField id="filled-basic" label="Password" variant="filled" /><br/>
<div>
  <div>
    <TextField variant='standard'label="Username" helperText="userName is required"onChange={(e)=>console.log(e.target.value)} required />
    <TextField variant='standard'type="Password" helperText="Password is required"/>
    {/* <LockOutlinedIcon></LockOutlinedIcon> */}
  </div>
</div>
    </div>
  )
}

export default Hell