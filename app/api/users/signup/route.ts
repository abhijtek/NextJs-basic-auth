import connect from "@/app/dbConfig/dbConfig.ts";
import User from "@/models/userModel.js";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";
export async function POST(req: NextRequest) {
  try {
    const reqBody = await req.json();
    const { username, email, password } = reqBody;
    if (!username || !password || !email) {
      return NextResponse.json(
        { error: "all fields are req" },
        { status: 400 },
      );
    }
    console.log(reqBody);
    // check if user already exists
    const user = await User.findOne({email})

    if(user){
        return NextResponse.json({error:"User alerady exists"},{status:400});
    }

    // hash password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password,salt);

    const newUser = new User({
        username,
        email,
        password:hashedPassword
    })

    const savedUser = await newUser.save();
    console.log(savedUser);
    return NextResponse.json(
        {
        message:"User created",
        success:true,
        savedUser
        }
    )
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      { status: 500 },
    );
  }
}
