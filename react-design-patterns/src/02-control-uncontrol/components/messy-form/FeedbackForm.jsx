import React, { useRef, useState } from 'react'

const FeedbackForm = () => {
    const [email, setEmail] = useState('');
    const [name , setName] = useState('');
    const messageRef = useRef();   // using ref for message 

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(!name){
            alert("Name is required");
            return;
        }
        if(!email){
            alert("Email is required");
            return;
        }
        if(!messageRef.current.value){
            // alert("Message is required");
            messageRef.current.focus();
            return;
        }
        console.log("Form submitted:", {name, email, message: messageRef.current.value});
    }

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <div>
            <input type="text"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder='Name'
            />
        </div>
        <br />
        <div>
            <input 
            type="email"
            value={email}
            onChange={(e)=> setEmail(e.target.value)} 
            placeholder='Email'
            />
        </div>
        <br />
        <textarea
        ref={messageRef}
        placeholder='Message'
        />

        <br />
        <button
        type='submit'
        >
            Submit
        </button>
      </form>
    </div>
  )
}

export default FeedbackForm
