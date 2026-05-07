import React, { useEffect, useRef } from 'react'

const AutoFocusInput = () => {
    const inputRef = useRef(null);

    useEffect(()=>{
        inputRef.current.focus();
    },[]);

  return (
    <div>
      <input type="text" 
      placeholder='Type here ...'
      ref={inputRef}
      />
    </div>
  )
}

export default AutoFocusInput
