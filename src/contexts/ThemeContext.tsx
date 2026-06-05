import { createContext, useContext, useEffect, useReducer } from "react";

const ThemeContext = createContext(null);

const reducer = (state, action) => {
  if (action.type === "TOGGLE") {
    return state === "light" ? "dark" : "light";
  }
  return state;
};

export function ThemeProvider({ children }) {
  const [theme, dispatch] = useReducer(
    reducer,
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
