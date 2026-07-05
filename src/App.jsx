import { useState } from "react";
import "./App.css";

export default function App() {
  const [inputPlayerName, setInputPlayerName] = useState("");

  const handleChange = (event) => {
    setInputPlayerName(event.target.value);
  };

  const handleSubmit = () => {
    console.log("Player name:", inputPlayerName);
  };

  return (
    <main>
      <div>
        <input
          onChange={handleChange}
          value={inputPlayerName}
          placeholder="Player#EUW"
        />
        <button onClick={handleSubmit}>NOTE</button>
      </div>
    </main>
  );
}
