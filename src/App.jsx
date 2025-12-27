import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Sidebar from "./components/Sidebar/Sidebar";
import Noteslist from "./components/Noteslist/Noteslist";
import Editor from "./components/Editor/Editor";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex h-screen bg-zinc-900 text-white">
        <div className="">
          <Sidebar />
        </div>

        <div className="">
          <Noteslist />
        </div>

        <Editor />
      </div>
    </>
  );
}

export default App;
