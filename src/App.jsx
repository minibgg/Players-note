import { useState } from "react";
import "./App.css";

export default function App() {
  const [inputPlayerName, setInputPlayerName] = useState("");
  const [inputPlayerDiscription, setInputPlayerDiscription] = useState("");
  const [inputSearchPlayer, setInputSearchPlayer] = useState("");
  const [players, setPlayers] = useState([]);

  const handleChangeNameTag = (event) => {
    setInputPlayerName(event.target.value);
  };

  const handleChangeDiscription = (event) => {
    setInputPlayerDiscription(event.target.value);
  };

  const handleChangeSearchPlayer = (event) => {
    setInputSearchPlayer(event.target.value);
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

  const filteredPlayers = players.filter((p) =>
    p.name.toLowerCase().includes(inputSearchPlayer.toLowerCase()),
  );

  return (
    <main className="app-container">
      <div className="input-group">
        <input
          className="input-field input-name"
          onChange={handleChangeNameTag}
          value={inputPlayerName}
          placeholder="Player#EUW1"
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
      </div>
      <div className="input-group">
        <input
          className="input-field input-desc"
          onChange={handleChangeDiscription}
          value={inputPlayerDiscription}
          placeholder="very bad player"
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
      </div>
      <button className="submit-btn" onClick={handleSubmit}>
        NOTE
      </button>
      <div className="search-group">
        <input
          className="input-field input-search"
          onChange={handleChangeSearchPlayer}
          value={inputSearchPlayer}
          placeholder="Search by name..."
        />
      </div>

      <ul className="players-list">
        {filteredPlayers.map((p) => (
          <li key={p.id} className="player-card">
            <div className="player-header">
              <span className="player-avatar">👤</span>
              <span className="player-name">{p.name}</span>
              {p.tag && <span className="player-tag">#{p.tag}</span>}
            </div>
            <p className="player-desc">{p.discription}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
