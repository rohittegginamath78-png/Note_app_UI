import NoteCard from "./Notecard";
import { notes } from "../../data/Notes"

export default function NotesList() {
  return (
    <div className="w-80 h-full bg-zinc-900 border-x border-zinc-700 p-3 overflow-y-auto">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
}
