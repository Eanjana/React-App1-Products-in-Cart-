import React from 'react'
import './First.css'
import { useState } from 'react'

function First({username,imgurl}) {

  const[state,setState]=useState("Available")

  function addItem(){
    setState("Sold Out")
  }
  function removeItem(){
    setState("Available")
  }

  return (
    <div>

      <div className="Main1">
        <h1 className='one'>{state}</h1>
        <h1>{username}</h1>
        <img src={imgurl} alt="" />
        <button onClick={addItem}>Add</button>
        <button onClick={removeItem}>Remove</button>
      </div>

      <br></br>
      
    </div>
  )
}

export default First