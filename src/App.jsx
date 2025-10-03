import React from "react";
import AddTodoForm from "./components/addTodo";
import Todos from "./components/todo";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="h-screen w-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 flex flex-col items-center p-4 sm:p-6 lg:p-8 overflow-auto">
      <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-100 tracking-wide mb-12 drop-shadow-lg w-full text-center">
        Crazy Todo
      </h1>
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">
        <AddTodoForm />
        <Todos />
        <Footer></Footer>
      </div>
    </div>
  );
};

export default App;
