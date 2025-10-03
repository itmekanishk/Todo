import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo, toggleTodo } from "../Features/todoSlice";
import { Trash2, CheckCircle } from "lucide-react";
import { format } from "date-fns";

const formatDate = (isoString) => {
  if (!isoString) return "No due date ⏳";
  return format(new Date(isoString), "dd MMM yyyy • hh:mm a");
};

const Todos = () => {
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col items-center w-full">
      <ul className="w-full md:w-3/4 flex flex-col gap-5">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 p-5 rounded-xl shadow-lg hover:shadow-gray-800 hover:scale-[1.02] transition-all"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(toggleTodo(todo.id))}
                  className="w-5 h-5 accent-gray-500 cursor-pointer"
                />
                <span
                  className={`text-lg text-white font-medium ${
                    todo.completed ? "line-through opacity-60" : ""
                  }`}
                >
                  {todo.text}
                </span>
                {todo.completed && <CheckCircle className="text-green-500" size={20} />}
              </div>

              <span className="text-sm text-gray-400 ml-8">
                📅 {formatDate(todo.date)}
              </span>
            </div>

            <button
              onClick={() => dispatch(removeTodo(todo.id))}
              className="p-2 bg-red-600 hover:bg-red-700 rounded-md transition-all"
              title="Delete todo"
            >
              <Trash2 size={18} className="text-white" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;



