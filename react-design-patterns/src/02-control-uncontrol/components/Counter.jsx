import React, { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0);
    
    const inc = () => { 
        setCount(count + 1);
    }
  return (
    <div>
      <h2>Count : {count}</h2>
      <br />
      <br />
      <button onClick={inc}>
        Increment
      </button>
    </div>
  )
}

export default Counter
