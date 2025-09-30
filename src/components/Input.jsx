import { useState } from "react";

export default function Input({setTodoList}) {
  const [task, setTask] = useState("");

  function handleKeyDown(e) {
    if (e.key === "Enter" && task != '') {
      setTodoList((prev)=>[...prev, {id: crypto.randomUUID(), isCompleted: false, title: task, display: 'block'}])
      setTask(""); // clear input
      e.target.value = '';
    }
  }

  return (
    <div id="input" className="flex rounded-sm">
      <div className="w-[10%] p-4">
        <div className="w-6 h-6 rounded-full border border-gray-400"></div>
      </div>
      <input
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
        type="text"
        placeholder="Create a new todo..."
        className="w-[90%] bg-transparent outline-none px-4 py-2 text-xl font-medium"
      />
    </div>
  );
}
