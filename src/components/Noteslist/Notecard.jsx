export default function NoteCard({ note }) {
  return (
    <div className="mb-2 rounded-lg p-3 bg-zinc-800 hover:bg-zinc-700 cursor-pointer">
      <h3 className="font-medium text-sm">{note.title}</h3>
      <p className="text-xs text-zinc-400 mt-1">
        {note.date} • {note.images} images
      </p>
    </div>
  );
}
