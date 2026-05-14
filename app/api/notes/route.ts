export const runtime="nodejs"


import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { connectDB } from "@/lib/db";
import Note from "@/lib/models/Note";
import { authOptions } from "../auth/[...nextauth]/route";

// fetch all notes of logged-in user
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const notes = await Note.find({
    email: session.user.email,
  }).sort({ createdAt: -1 });

  return NextResponse.json(notes);
}

// create a new note
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { title, content } = await req.json();

  await connectDB();

  const newNote = await Note.create({
    email: session.user.email,
    title,
    content,
  });

  return NextResponse.json(newNote);
}
