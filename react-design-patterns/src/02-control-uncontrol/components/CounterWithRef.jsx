import React, { useRef, useState } from 'react'

const CounterWithRef = () => {
    const countRef = useRef(0); // Persistent Between Renders
    const [renderCount, setRenderCount] = useState(0); // For forcing re-renders

    const inc = () =>{
        countRef.current = countRef.current + 1;
        console.log("Ref Count:", countRef.current);

    }
  return (
    <div>
      
    </div>
  )
}

export default CounterWithRef
