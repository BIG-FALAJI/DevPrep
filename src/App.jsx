import "./App.css";
import { Route, Routes } from "react-router";
import { route } from "./Route/route";
// import { useContext } from "react";
// import { Context } from "./Shared/lib/ContextApi";
// import NavBar from "./NavBar";

function App() {
  // const { darkMode, text, bgColor } = useContext(Context);

  return (
    <div>
      <Routes>
        {route.map(({ path, component: Component }) => (
          <Route path={path} element={<Component />} />
        ))}
      </Routes>
    </div>
  );
}

export default App;
