import React, { useContext } from "react";
import { themeContext } from "../context/themeContext";
import { FiPlusCircle } from "react-icons/fi";
function TodoForm({ addTodo, setFilter, filter }) {
  const { theme } = useContext(themeContext);

  return (
    <form onSubmit={addTodo} className="mb-6 space-y-4 text-base  ">
      {/* Todo Input */}
      <input
        type="text"
        name="todo"
        placeholder="Add a new todo"
        className={`w-full rounded-lg p-3 font-semibold outline-none transition
        ${
          theme === "dark"
            ? "bg-gray-600 text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-500"
            : "bg-gray-200 text-black placeholder-gray-500 focus:ring-2 focus:ring-blue-500"
        }`}
      />

      {/* Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="date"
          name="due_date"
          className={`w-full rounded-lg p-3 font-semibold outline-none transition
          ${
            theme === "dark"
              ? "bg-gray-600 text-white focus:ring-2 focus:ring-blue-500"
              : "bg-gray-200 text-black focus:ring-2 focus:ring-blue-500"
          }`}
        />

        <input
          type="time"
          name="due_time"
          className={`w-full rounded-lg p-3 font-semibold outline-none transition
          ${
            theme === "dark"
              ? "bg-gray-600 text-white focus:ring-2 focus:ring-blue-500"
              : "bg-gray-200 text-black focus:ring-2 focus:ring-blue-500"
          }`}
        />
      </div>

      {/* Add Button */}
      <button
        type="submit"
        className="w-full sm:w-auto rounded-lg bg-blue-600 px-8 py-3 font-bold text-white transition hover:bg-blue-700 active:scale-95 cursor-pointer"
      >
        <FiPlusCircle className="inline-block " />
      </button>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2 pt-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-lg border px-4 py-2 transition cursor-pointer
          ${
            filter === "all"
              ? "bg-blue-600 border-blue-600 text-white"
              : "border-gray-400 bg-gray-400/20 hover:bg-gray-500 text-white"
          }`}
        >
          All
        </button>

        <button
          type="button"
          onClick={() => setFilter("completed")}
          className={`rounded-lg border px-4 py-2 transition cursor-pointer
          ${
            filter === "completed"
              ? "bg-green-600 border-green-600 text-white"
              : "border-gray-400 bg-gray-400/20 hover:bg-gray-500 text-white"
          }`}
        >
          Completed
        </button>

        <button
          type="button"
          onClick={() => setFilter("pending")}
          className={`rounded-lg border px-4 py-2 transition cursor-pointer
          ${
            filter === "pending"
              ? "bg-orange-500 border-orange-500 text-white"
              : "border-gray-400 bg-gray-400/20 hover:bg-gray-500 text-white"
          }`}
        >
          Pending
        </button>
      </div>
    </form>
  );
}

export default TodoForm;