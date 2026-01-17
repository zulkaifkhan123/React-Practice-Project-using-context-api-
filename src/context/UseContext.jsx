import React, { createContext, useContext, useState, useEffect } from "react";

let UserContext = createContext({
  Todos: [],
  addTodo: (todo) => {},
  updateTodo: (id, todo) => {},
  deleteTodo: (id) => {},
  toggleCommplete: (id) => {},
});

let contexter = () => {
  return useContext(UserContext);
};

function UseContext({ children }) {
  // Load from localStorage initially
  const [Todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // Save todos to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(Todos));
  }, [Todos]);

  // Add a new todo
  let addTodo = (todo) => {
    setTodos((prev) => [...prev, { id: Date.now(), todo, completed: false }]);
  };

  // Update existing todo
  let updateTodo = (id, newTodo) => {
    setTodos((prevsTodos) =>
      prevsTodos.map((todos) => (todos.id === id ? { ...todos, todo: newTodo } : todos))
    );
  };

  // Delete a todo
  let deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((prev) => prev.id !== id));
  };

  // Toggle completed status
  let toggleCommplete = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((prev) =>
        prev.id === id ? { ...prev, completed: !prev.completed } : prev
      )
    );
  };

  return (
    <UserContext.Provider
      value={{
        Todos,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleCommplete,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export default UseContext;
export { contexter };
