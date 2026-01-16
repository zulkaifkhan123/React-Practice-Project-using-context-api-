import React, { Children, createContext, useContext } from 'react'

let UserContext = createContext();

let contexter = () => {
    return useContext(UserContext);
}


function UseContext({children}) {
  return (
    <UserContext.Provider >
        {children}
    </UserContext.Provider >
  )
}

export default {UseContext , contexter} ;