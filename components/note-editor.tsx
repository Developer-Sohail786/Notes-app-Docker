"use client";
import { useState,useEffect } from "react";

import { Note } from "@/lib/type";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Save, X } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";

interface NoteEditorProps {
  note: Note;
  onSave: (note: Note) => void
  onCancel: ()=> void
}

const NoteEditor = ({ note,onCancel, onSave}: NoteEditorProps) => {
  const [title, settitle] = useState(note.title);
  const [content, setcontent] = useState(note.content);
  useEffect(() => {
  settitle(note.title);
  setcontent(note.content);
}, [note]);

  const handleSave =()=>{
    onSave({
      ...note,
      title: title.trim() || "Untitled note",
      content
    })
    settitle(""),
    setcontent("")
  }

  return (
    <Card>
      <CardHeader>
        <Input
          value={title}
          onChange={(e) => settitle(e.target.value)}
          placeholder="Note title"
          className="text-xl font-bold border-none px-0 focus-visible:ring-0"
        />
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[calc(100vh-350px)]">
        <Textarea
          value={content}
          onChange={(e) => setcontent(e.target.value)}
          placeholder="Write note here"
          className="min-h-[calc(100vh-350px)] resize-none border-none focus-visible:ring-0 p-0"
        />
        </ScrollArea>
      </CardContent>
      <CardFooter className="flex justify-end space-x-2">
        <Button className="cursor-pointer" variant="outline" onClick={onCancel}>
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
        <Button className="cursor-pointer" onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" /> Save
        </Button>
      </CardFooter>
    </Card>
  );
};

export default NoteEditor;
