import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Note from "@/lib/models/Note";

export const runtime = "nodejs";

// DELETE API
export async function DELETE(
  _: Request,
  context: {params: Promise<{id: string}>}
) {
    const {id} = await context.params
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const deleted = await Note.findOneAndDelete({
    _id: id,
    email: session.user.email,
  }); //per user safety
  console.log("DELETE",id, session.user.email);


  if(!deleted){
    return NextResponse.json(
        {message:"Note not found"},
        {status:404}
    )
  }
  return NextResponse.json({success:true})
}

// SAVE/UPDATE API

export async function PUT(req:Request,context:{params: Promise<{id: string}>}){
    const {id}= await context.params
    const session= await getServerSession(authOptions)
    if(!session?.user?.email){
        return NextResponse.json(
            {message:"Unauthoorized"},
            {status:401}
        )
        
    }
    const {title, content}= await req.json()
    await connectDB()

    const updated= await Note.findOneAndUpdate(
        {_id:id,email:session.user.email},
        {title,content},
        {new: true}
    )
    if(!updated){
        return NextResponse.json(
            {message:"Note not found"},
            {status:404}
        )
    }
    return NextResponse.json(updated)
}
