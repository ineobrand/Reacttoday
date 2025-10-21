import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Day4() {
    let [formData,setFormData] = useState({
        firstName:"",
        lastName:"",
        email:"",
        password:""
    });
    let navigate = useNavigate()
    

    let handleChange =(lino)=>{
        // console.log(`${lino.target.name} : ${lino.target.value}`)
        setFormData({...formData,[lino.target.name]:lino.target.value})
    }

    let handleSubmit =(boy)=>{
        boy.preventDefault()
        
        if (formData.password.length < 7) {
            return alert("Password must be up to 7")
        }

        navigate('/dashboard', {state:formData.firstName})
    }

  return (
    <div className=' h-screen grid place-items-center bg-slate-900 content-center gap-2.5 text-white'>
        <h1 className=' text-4xl font-bold'>Register Form</h1>
        <form onSubmit={handleSubmit} className=' flex flex-col gap-2.5'>
            <label className=' flex flex-col gap-1.5'>
                FirstName 
                <input type="text" className="border-2 border-white p-3 "name='firstName' onChange={handleChange} required/>
            </label>
            <label className=' flex flex-col gap-1.5'>
                LastName 
                <input type="text" className="border-2 border-white p-3 "name='lastName' onChange={handleChange} required/>
            </label>
            <label className=' flex flex-col gap-1.5'>
                Email 
                <input type="email"className="border-2 border-white p-3 " name='email' onChange={handleChange} required/>
            </label>
            <label className=' flex flex-col gap-1.5'>
                Password 
                <input type="password" className="border-2 border-white p-3 "name='password' onChange={handleChange} required/>
            </label>
            <button className=' bg-sky-400 text-black p-3 text-2xl cursor-pointer'>sign up</button>
        </form>
    </div>
  )
}

export default Day4