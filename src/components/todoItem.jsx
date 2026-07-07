import React, { useContext, useState } from "react";
import { themeContext } from "../context/themeContext";
import{FiPlus,FiEdit,FiTrash,FiCheck,FiSquare} from "react-icons/fi"
function TodoItem({
  todo,
  completeTodo,
  deleteTodo,
  editTodo,
  formatTime,
}) {
  const { theme } = useContext(themeContext);

  const [isEditing, setIsEditing] = useState(false);

  const [text, setText] = useState(todo.text);
  const [dueDate, setDueDate] = useState(todo.duedate);
  const [dueTime, setDueTime] = useState(todo.duetime);

  const handleSave = () => {
    if (text.trim() === "") return;

    editTodo(todo.id, text, dueDate, dueTime);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setText(todo.text);
    setDueDate(todo.duedate);
    setDueTime(todo.duetime);
    setIsEditing(false);
  };

  return (
    <li
      className={`rounded-xl p-4 mb-4 shadow-md transition
      ${
        todo.completed
          ? "bg-green-300/30"
          : theme === "dark"
          ? "bg-gray-700"
          : "bg-gray-200"
      }`}
    >
      {isEditing ? (
        <>
          <div className="space-y-3">

            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full rounded-lg p-2 border text-black"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="rounded-lg p-2 border text-black"
              />

              <input
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="rounded-lg p-2 border text-black"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleSave}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>

              <button
                onClick={handleCancel}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>

          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

            <div>

              <h2
                className={`text-xl font-bold ${
                  todo.completed ? "line-through" : ""
                }`}
              >
                {todo.text}
              </h2>

              <p className="text-sm mt-2 opacity-80">
                {todo.duedate && todo.duetime
                  ? `Due: ${todo.duedate} ${formatTime(todo.duetime)}`
                  : "No Due Date"}
              </p>

            </div>

            <div className="flex flex-wrap gap-2">

              <button
                onClick={() => completeTodo(todo.id)}
                className={`${todo.completed?"bg-yellow-300 cursor-pointer hover:bg-yellow-400":"cursor-pointer bg-green-400 hover:bg-green-500"} text-white px-3 py-2 rounded`}
              >
                {todo.completed ? <FiSquare/> : <FiCheck/>}
              </button>

             <button
  onClick={() => {
    if (!todo.completed) {
      setIsEditing(true);
    }
  }}
  disabled={todo.completed}
  className={`px-3 py-2 rounded font-semibold transition ${
    todo.completed
      ? "bg-gray-400 text-gray-700 cursor-not-allowed opacity-60"
      : "bg-blue-500 hover:bg-blue-600 text-white cursor-pointer"
  }`}
>
  <FiEdit className="inline-block mr-1" />
</button>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="bg-red-500 cursor-pointer hover:bg-red-600 text-white px-3 py-2 rounded"
              >
              <FiTrash className="inline-block mr-1" />
              </button>

            </div>

          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;