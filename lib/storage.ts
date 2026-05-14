import { Note } from "./type";

const STORAGE_KEY = "notes";

export function loadNotes(): Note[] {
  if (typeof window === "undefined") return [];

  const savedNotes = localStorage.getItem(STORAGE_KEY);
  if (savedNotes) {
    try {
      return JSON.parse(savedNotes);
    } catch (error) {
      console.error("Failed", error);
      return [];
    }
  }
  return [];
}

export function saveNotes(notes: Note[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
