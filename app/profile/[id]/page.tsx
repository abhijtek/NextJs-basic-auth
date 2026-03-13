"use client";

import axios from "axios";
import { use, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function UserProfilePage({ params }: any) {

    const router = useRouter();
    const [out, setOut] = useState(false);

    const signOutFn = async () => {
        try {
            setOut(true);
            const res = await axios.get("/api/users/logout");
            console.log(res);
            router.push("/login");
        } catch (error: any) {
            console.log(error);
            toast.error(error.message);
        } finally {
            setOut(false);
        }
    };
   const {id} = use(params as any);
    return (
        <>
        <Toaster/>
        <div className="min-h-screen flex flex-col items-center justify-center text-4xl">
            <h1>Profile</h1>
            <h1 className="text-white text-4xl">{id}</h1>

            <button
                onClick={signOutFn}
                className="p-4 px-6 bg-blue-500 text-white hover:bg-blue-400"
            >
                {out ? "Please wait.." : "Logout"}
            </button>
        </div>
        </>
    );
}