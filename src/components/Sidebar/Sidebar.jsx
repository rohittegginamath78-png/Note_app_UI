export default function Sidebar() {
  return (
    <div className="w-64 h-full bg-zinc-800 p-4 flex flex-col">
      {/* Logo */}
      <div className="text-xl font-bold mb-6">
        Notes
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-2 flex-1">
        <button className="text-left px-3 py-2 rounded hover:bg-zinc-700">
          All Notes
        </button>
        <button className="text-left px-3 py-2 rounded hover:bg-zinc-700">
          Daily
        </button>
        <button className="text-left px-3 py-2 rounded hover:bg-zinc-700">
          Personal
        </button>
      </div>

      {/* Profile */}
      <div className="border-t border-zinc-700 pt-4">
        <p className="text-sm">Nikhil</p>
      </div>
    </div>
  );
}
