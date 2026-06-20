import React from 'react'
import { useState } from 'react'

const Events = () => {
    const[state,setState] =useState();
    const [number,setNumber]=useState(10);
 
    const increment = () => {
      setNumber(number+1);

  }

  const decrement = () => {
    //setNumber(number-1);
    if (number<0){
      setNumber(number-1);
    }
    
  }
  return (
    <>
      
      <button onClick={increment}>Increement</button>
      <h1>Numbers:{number}</h1>
      <button onClick={decrement}>Decrement</button>
    </>
  )
}

export default Events

