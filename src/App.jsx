import TodoForm from "./components/Input";
import TodoItem from "./components/Todoitems";
import { contexter } from "./context/UseContext";
import { useEffect } from "react";

function App() {
  let { 
    Todos, 
    addTodo, 
    updateTodo, 
    deleteTodo, 
    toggleCommplete 
  } = contexter();
  
  useEffect(() => {
  console.log("Todos state updated:", Todos);
}, [Todos]);


  return (
    <>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {Todos.map((todo)=> (
              <TodoItem todo={todo} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
