"use client";

import { useState, useEffect } from "react";
import { Note } from "@/lib/type";
import NoteSideBar from "@/components/NotesSidebar";
import Header from "@/components/headers";
import NoteView from "@/components/note-view";
import NoteEditor from "@/components/note-editor";
import EmptyState from "@/components/empty-state";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const { status } = useSession();
  const router = useRouter();

  // redirect if not logged in
  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login?callbackUrl=/notes");
    }
  }, [status, router]);

  // fetching notes from db
  useEffect(() => {
    if (status !== "authenticated") return;
    const fetchNotes = async () => {
      const res = await fetch("/api/notes");
      if (!res.ok) return;

      const data = await res.json();
      setNotes(data);
      setActiveNote(data[0] || null);
    };
    fetchNotes();
  }, [status]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading...
      </div>
    );
  }

const createNewNote = async () => {
  try {
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "New Note",
        content: " ", 
      }),
    });

    if (!res.ok) {
      console.error("Failed to create note");
      return;
    }

    const newNote = await res.json();

    setNotes((prev) => [newNote, ...prev]);
    setActiveNote(newNote);
    setIsEditing(true);
  } catch (error) {
    console.error("Create note error:", error);
  }
};


  const selectNote = (note: Note) => {
    setActiveNote(note);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setIsEditing(false);
  };

  const saveNote = async (updatedNote: Note) => {
    const res = await fetch(`/api/notes/${updatedNote._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedNote),
    });
    if (!res.ok) return;

    const savedNote = await res.json();
    setNotes((prev) =>
      prev.map((note) => (note._id === savedNote._id ? savedNote : note)),
    );
    setActiveNote(savedNote);
    setIsEditing(false);
    
  };

  const deleteNote = async (id: string) => {
    const res= await fetch(`/api/notes/${id}`,{
      method:"DELETE",
    })
    if(!res.ok) return
    setNotes((prev)=>prev.filter((note) => note._id !== id));
    if (activeNote?._id === id) {
      setActiveNote(null);
    }
  };

  const renderNoteContent = () => {
    if (!activeNote && notes.length === 0) {
      return (
        <EmptyState
          message="Create your first note"
          buttonText="New Note"
          onButtonClick={createNewNote}
        />
      );
    }

    if (activeNote && isEditing) {
      return (
        <NoteEditor  key={activeNote._id}  note={activeNote} onSave={saveNote} onCancel={cancelEdit} />
      );
    }

    if (activeNote) {
      return <NoteView note={activeNote} onEdit={() => setIsEditing(true)} />;
    }

    return null;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header onNewNote={createNewNote} />

      <main className="container mx-auto p-10 grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
        <div className="col-span-1">
          <NoteSideBar
            onDeleteNote={deleteNote}
            createNewNote={createNewNote}
            notes={notes}
            onSelectNote={selectNote}
            activeNoteId={activeNote?._id}
          />
        </div>

        <div className="col-span-2">{renderNoteContent()}</div>
      </main>
    </div>
  );
}
