import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EmptyState from "./empty-state";
import { Note } from "@/lib/type";
import { formatDate } from "@/lib/storage";
import { Trash2 } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";

interface NoteSideBarProps {
  notes: Note[];
  onSelectNote: (note: Note) => void;
  createNewNote: () => void;
  onDeleteNote: (id: string) => void;
   activeNoteId?: string
}

const NoteSideBar = ({
  notes,
  onSelectNote,
  createNewNote,
  onDeleteNote,
  activeNoteId
}: NoteSideBarProps) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
      </CardHeader>
      <CardContent>
        {notes.length === 0 ? (
          <EmptyState
            message="No notes yet"
            buttonText="Start creating notes"
            onButtonClick={createNewNote}
          />
        ) : (
            <ScrollArea className="h-[calc(100vh-250px)]">
          <div>
            {notes.map((note) => (
              <div
                key={note._id}
                onClick={() => onSelectNote(note)}
                className={`p-3 rounded-md cursor-pointer hover:bg-accent transition-colors ${activeNoteId===note._id ?"bg-accent":""}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium">
                      {note.title.substring(0, 30)}
                      {note.title.length > 30 ? "..." : ""}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {note.content.substring(0, 40)}
                      {note.content.length > 30 ? "..." : ""}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {formatDate(note.createdAt)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteNote(note._id);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
};

export default NoteSideBar;
