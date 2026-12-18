import Counter from "./components/Counter";
import Settings from "./components/Settings";
import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <h1>Interactive Counter</h1>
      <p>Manage your counter easily</p>

      <Counter />

      <Settings darkMode={darkMode} setDarkMode={setDarkMode} />
    </div>
  );
}

export default App;
