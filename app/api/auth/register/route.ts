import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import User from "@/lib/models/User";
import {connectDB} from "@/lib/db";

type RegisterBody={
    email?: string,
    password?: string
}
export async function POST(req: Request){
    const body: RegisterBody= await req.json()
   const {email,password}=body
   if(!email || !password){
    return NextResponse.json(
        {message:"Missing fields"},
        {status:400}
    )
   }

    await connectDB() //db connection
    // chek if the user alreayd exist

    const existingUser= await User.findOne({email})
    if(existingUser){
        return NextResponse.json(
            {message:"User already exist"},
            {status:409}
        )
    }
    //password hashing
    const hashedPassword= await bcrypt.hash(password,10)

    // creating user

    await User.create({
        email,
        password:hashedPassword
    })

    return NextResponse.json({
        message:"User registered Succesfully"
    })
}