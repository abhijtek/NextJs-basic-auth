import connect from "@/app/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    await connect();
     
    const reqBody = await req.json();
    const { username, email, password } = reqBody;
    if (!username || !password || !email) {
      return NextResponse.json(
        { error: "all fields are req" },
        { status: 400 },
      );
    }
    console.log("the req body we got",reqBody);
    // check if user already exists
    const user = await User.findOne({
      $or: [{ email }, { username }],
    });
    
    if(user){
        return NextResponse.json(
          { error: "User already exists with this email or username" },
          { status: 400 },
        );
    }

    // hash password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password,salt);
   console.log("password is created successfully")
    const newUser = new User({
        username,
        email,
        password:hashedPassword
    })
    console.log("new user is created i think")
    const savedUser = await newUser.save();
    console.log("saved user is",savedUser);
    return NextResponse.json(
        {
        message:"User created",
        success:true,
        savedUser
        }
    )
  } catch (error: unknown) {
    const err = error as { code?: number; message?: string; keyPattern?: Record<string, number> };
    if (err?.code === 11000) {
      const duplicateField = err?.keyPattern ? Object.keys(err.keyPattern)[0] : "field";
      return NextResponse.json(
        { error: `Duplicate value for ${duplicateField}` },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        error: err?.message || "no error message caught",
      },
      { status: 500 },
    );
  }
}
