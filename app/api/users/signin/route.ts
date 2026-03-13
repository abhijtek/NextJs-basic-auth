import connect from "@/app/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";

import jwt from "jsonwebtoken"
connect();
export async function POST(req:NextRequest){
    
    try {
    
        const reqBody = await req.json();
        const {email,password} = reqBody;
        console.log("body recieved is:",reqBody);

        const user = await User.findOne({email});
        if(!user){
            return NextResponse.json({
                error:"User does not exist",
                status:400
            })
        }
        console.log("User exitsts checked")

        const ispassvalid = await bcryptjs.compare(password,user.password);
        if(!ispassvalid){
            return NextResponse.json({
                error:"incorrect credentials",
                status:400
            })
        }
       console.log("paswrod correct checked")
        const tokenData = {
            id:user._id,
            username:user.username,
            email:user.email
        }

        const token =  jwt.sign(tokenData,process.env.TOKEN_SECRET!,{expiresIn:"1d"});
        // standard way to handle response
        const res = NextResponse.json({
            message:"Login Successful",
            success:"true",
            status:202
        })

        res.cookies.set("token",token,{
            httpOnly:true,
        })
        console.log("token created");
        return res;
    } catch (error:any) {
         return NextResponse.json({error:error.message},{status:500});
    }
}