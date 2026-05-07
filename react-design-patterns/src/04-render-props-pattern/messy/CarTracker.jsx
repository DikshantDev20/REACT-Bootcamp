import React, { useState } from 'react'

const CarTracker = () => {

    const [position , setPosition] = useState({x:0, y:0});

    const handleMouseMove = (e) =>{
        setPosition({ x:e.clientX, y:e.clientY});
    }


  return (
    <div
    onMouseMove={handleMouseMove}
    >
      <p>
        🛻 This is my car and it is at {position.x} {position.y}
      </p>
    </div>
  )
}

export default CarTracker
