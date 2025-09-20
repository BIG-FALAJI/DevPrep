import React, { createContext, useState } from "react";

export const Context = createContext();

const ContextApi = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const text = darkMode ? "text-white" : "text-black";
  const bgColor = darkMode ? "bg-black" : "bg-white";
  function handleDarkMode() {
    setDarkMode(!darkMode);
  }

  return (
    <Context.Provider value={{ darkMode, handleDarkMode, text, bgColor }}>
      {children}
    </Context.Provider>
  );
};

export default ContextApi;
