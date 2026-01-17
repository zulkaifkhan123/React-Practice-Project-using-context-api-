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
  const [Todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(Todos));
  }, [Todos]);

  let addTodo = (todo) => {
    setTodos((prev) => [...prev, { id: Date.now(), todo, completed: false }]);
  };

  let updateTodo = (id, newTodo) => {
    setTodos((prevsTodos) =>
      prevsTodos.map((todos) => (todos.id === id ? { ...todos, todo: newTodo } : todos))
    );
  };

  let deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((prev) => prev.id !== id));
  };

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
