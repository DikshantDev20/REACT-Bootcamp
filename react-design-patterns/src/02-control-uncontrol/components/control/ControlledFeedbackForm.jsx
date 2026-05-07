import React, { useRef, useState } from 'react'

const ControlledFeedbackForm = () => {
    const [form, setForm] = useState({
        name: '',
        email: '',
        message: '',
    })

    const handleChange = (e) =>{
        const {name, value}= e.target;
        setForm({...form, [name]: value})
    }

     const handleSubmit = (e) =>{
        e.preventDefault();

        if(!form.name){
            nameRef.current.focus();
            return;
        }
        if(!form.email){
            emailRef.current.focus();
            return;
        }
        if(!form.message){
            messageRef.current.focus();
            return;
        }
        console.log(form);

     }

     const nameRef = useRef(null);
     const emailRef = useRef(null);
     const messageRef = useRef(null);
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <div>
            <input type="text"
            name="name" 
            ref={nameRef}
            value={form.name}
            onChange={handleChange}
            placeholder='Name'
            />
        </div>
        <br />
        <div>
            <input 
            type="email"
            name="email"
            ref={emailRef}
            value={form.email}
            onChange={handleChange} 
            placeholder='Email'
            />
        </div>
        <br />
        <textarea
        name="message"
        ref={messageRef}
                value={form.message}
        placeholder='Message'
        onChange={handleChange}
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

export default ControlledFeedbackForm
