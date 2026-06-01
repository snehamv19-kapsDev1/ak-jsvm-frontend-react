import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { Amplify } from 'aws-amplify';
import awsConfig from './config/aws-exports';
import { AuthProvider } from "./components/auth/AuthContext.jsx";

Amplify.configure(awsConfig);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <AuthProvider/>
  </React.StrictMode>
);

// import { createContext, StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import App from './App.jsx'
// import { useState } from 'react';

// export const Context = createContext({isAuthenticated: false});

// const AppWrapper = ()=>{
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [user, setUser] = useState(false);

//   return(
//     <Context.Provider value={{isAuthenticated, setIsAuthenticated, user, setUser }}>
//         <App />
//     </Context.Provider>
//   )
// }
// Amplify.configure(awsConfig);

// createRoot(document.getElementById('root')).render(
//   // <StrictMode>
//   <AppWrapper />
//   // </StrictMode>,
// )


