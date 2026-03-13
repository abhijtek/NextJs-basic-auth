"use client"; //  to declare it as client component

import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

function SignUpPage() {
   const router = useRouter();
    const [user,setUser] = useState({
        email:"",
        password:"",
        username:"",
    })
    const [buttonDisabled,setButtonDisabled] = useState(false);
    const [loading,setLoading] = useState(false);
    async function onSignUp(){
      try {
        setLoading(true)
        const res = await axios.post("/api/users/signup",user);
        console.log("SignUp success",res.data);
        // toast.success("User registered successfully");
        router.push("/login");
      } catch (error:any) {
        console.log("signup front error",error?.message);
        toast.error(error?.response?.data?.error || "signup failed")
      }
      finally{
        setLoading(false);
      }
    }

    useEffect(()=>{
      if(user.email && user.password && user.username){
        setButtonDisabled(false);
      }
      else{
        setButtonDisabled(true);
      }
    },[user])
  return (
    <>
    <div><Toaster/></div>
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
   {loading ? <h1>Loading...</h1>:(!buttonDisabled ? <button className='mt-2 w-80 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 active:bg-gray-700' onClick={onSignUp}>SignUp</button> : <h1 className='mt-2 w-80 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 active:bg-gray-700 text-center' >All Fields are required !</h1>)}
   <Link href="/login">Already Logged In ?</Link>
    </div>
    </>
  )
}

export default SignUpPage
