import React from 'react'
import { useNavigate } from 'react-router-dom'

function Dog() {

let navigate = useNavigate();

  function  redirectHandler(){
    console.log("hello i am navigate hook i done extra  task");
    
      navigate('/')
  }
  return (
    <div>
      <h1> woof woof </h1>
      <button onClick={redirectHandler}>Visit Main Componets</button>
    </div>
  )
}

export default Dog