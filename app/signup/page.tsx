"use client"; //  to declare it as client component

import React, { useState } from 'react'
import Link from 'next/link';
import { useRouter } from 'next/router';
import axios from 'axios';

function SignUpPage() {
   const router = useRouter();
    const [user,setUser] = useState({
        email:"",
        password:"",
        username:"",
    })
    const [buttonDisabled,setButtonDisabled] = useState(false);
    function onSignUp(){

    }
  return (
    <div className='inline-flex flex-col gap-1 ml-[43%] mt-[10%]'>
   <h1>SignUp</h1>
   <label htmlFor="username">UserName</label>
   <input className='w-80 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200' type="text" 
   id = "username" 
   value={user.username} 
   onChange={(e)=>setUser({...user,username:e.target.value})}
   placeholder='username'/>
      <label htmlFor="email">email</label>
   <input className='w-80 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200' type="text" 
   id = "email" 
   value={user.email} 
   onChange={(e)=>setUser({...user,email:e.target.value})}
   placeholder='email'/>
      <label htmlFor="password">password</label>
   <input className='w-80 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200' type="text" 
   id = "password" 
   value={user.password} 
   onChange={(e)=>setUser({...user,password:e.target.value})}
   placeholder='password'/>
   <button className='mt-2 w-80 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 active:bg-gray-700' onClick={onSignUp}>SignUp</button>
   <Link href="/login">Already Logged In ?</Link>
    </div>
  )
}

export default SignUpPage
