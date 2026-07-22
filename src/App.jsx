import { useState } from "react";
import "./App.css";

export default function App() {
  const [inputPlayerName, setInputPlayerName] = useState("");
  const [inputPlayerDiscription, setInputPlayerDiscription] = useState("");
  const [players, setPlayers] = useState([]);

  const handleChangeDiscription = (event) => {
    setInputPlayerDiscription(event.target.value);
  };

  const handleChangeNameTag = (event) => {
    setInputPlayerName(event.target.value);
  };

  const handleSubmit = () => {
    const trimmed = inputPlayerName.trim();
    if (!trimmed) return;
    if (!inputPlayerDiscription) return;

    const [name, tag] = trimmed.split("#");

    const newPlayer = {
      id: crypto.randomUUID(),
      name,
      discription: inputPlayerDiscription,
      tag: tag || "",
      fullName: trimmed,
    };

    setPlayers((prev) => [...prev, newPlayer]);
    setInputPlayerName("");
    setInputPlayerDiscription("");
  };

  return (
    <main>
      <div>
        <input
          onChange={handleChangeNameTag}
          value={inputPlayerName}
          placeholder="Player#EUW1"
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
      </div>
      <div>
        <input
          onChange={handleChangeDiscription}
          value={inputPlayerDiscription}
          placeholder="very bad player"
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
      </div>
      <button onClick={handleSubmit}>NOTE</button>

      <ul>
        {players.map((p) => (
          <li key={p.id}>
            {p.name}#{p.tag} -- {p.discription}
          </li>
        ))}
      </ul>
    </main>
  );
}
