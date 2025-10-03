import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../Features/todoSlice";
import { Plus, CalendarClock } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const AddTodoForm = () => {
  const [input, setInput] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (!input) return;
    dispatch(
      addTodo({
        text: input,
        date: selectedDate ? selectedDate.toISOString() : null,
      })
    );
    setInput("");
    setSelectedDate(null);
  };

  return (
    <form
      onSubmit={addTodoHandler}
      className="flex flex-col md:flex-row gap-4 items-center justify-center mb-12 w-full md:w-3/4"
    >
      {/* Todo Input */}
      <input
        type="text"
        placeholder="Enter a todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full md:w-1/2 p-3 rounded-lg shadow-md bg-zinc-800 text-white placeholder-gray-500 outline-none border border-zinc-700 focus:border-gray-400 transition-all"
      />

      {/* Date Picker */}
      <div className="relative w-full md:w-1/3 flex items-center bg-zinc-800 rounded-lg border border-zinc-700 hover:border-gray-400 transition-all">
        <CalendarClock
          size={20}
          className="absolute left-3 text-gray-400 pointer-events-none"
        />
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          showTimeSelect
          timeFormat="HH:mm"
          timeIntervals={30}
          dateFormat="dd MMM yyyy • HH:mm"
          placeholderText="Pick due date & time (optional)"
          className="w-full pl-10 pr-3 py-3 bg-transparent text-white placeholder-gray-500 outline-none cursor-pointer"
          calendarClassName="!bg-zinc-900 !border-zinc-700 !text-white rounded-lg shadow-lg"
          popperClassName="!bg-zinc-900 !border-zinc-700 !text-white"
        />
      </div>

      {/* Add Button */}
      <button
        type="submit"
        className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-transform transform hover:scale-105"
      >
        <Plus size={20} />  Todo
      </button>
    </form>
  );
};

export default AddTodoForm;




