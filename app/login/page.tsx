"use client"; // to declare it as client component

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

function SignInPage() {
  const router = useRouter();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [buttonDisable, setButtonDiable] = useState(false);
  async function onSignIn() {
    try {
      setButtonDiable(true);
      console.log("clicked on signin")
      setButtonDiable(true);
      const res = await axios.post("/api/users/signin", user);
      console.log(res);
      router.push(`profile/${user.email.split('@')[0]}`)
    } catch (error: any) {
      console.error(error.message || "error logging in")
      toast.error(error.message || "error logging in");
    } finally {
      setButtonDiable(false);
    }
  }
  return (
    <>
      <div>
        <Toaster />
      </div>
      <div className="inline-flex flex-col gap-1 ml-[43%] mt-[10%]">
        <h1>SignIn</h1>

        <label htmlFor="email">email</label>
        <input
          className="w-80 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
          type="text"
          id="email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="email"
        />
        <label htmlFor="password">password</label>
        <input
          className="w-80 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
          type="text"
          id="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="password"
        />
        <button
          className="mt-2 w-80 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 active:bg-gray-700"
          onClick={onSignIn}
          disabled={buttonDisable}
        >
          {buttonDisable ? `Loading...` : `Sign In`}
        </button>
        <Link href="/signup">Not Registered- signup ?</Link>
      </div>
    </>
  );
}

export default SignInPage;
