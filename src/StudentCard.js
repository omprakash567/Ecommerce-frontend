import {React,useState} from 'react'
const{name,setName}=useState("")
const{email,setEmail}=useState("")

function StudentCard() {
  return (
    <div className="student-card">
      <h1>{name}</h1>
      <h2>Email:{email}</h2>
</div>
  )
}

export default StudentCard
