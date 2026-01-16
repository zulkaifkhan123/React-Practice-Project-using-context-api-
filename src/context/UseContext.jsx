import React, { Children, createContext, useContext, useState } from 'react'

let UserContext = createContext({
    Todos : [] ,
    addTodo : (todo) => {} ,
    updateTodo : (id , todo) => {} ,
    deleteTodo : (id) => {} ,
    toggleCommplete : (id) => {}
});


let contexter = () => {
    return useContext(UserContext);
}


function UseContext({children}) {
    
    let [Todos , setTodos] = useState([]);
    let addTodo = (todo) => {}
    let updateTodo = (id , todo) => {} 
    let deleteTodo = (id) => {} 
    let toggleCommplete = (id) => {}
    
  return (
    <UserContext.Provider value={{
        Todos , addTodo , updateTodo , deleteTodo , toggleCommplete
    }}>
        {children}
    </UserContext.Provider >
  )
}

export default {UseContext , contexter} ;