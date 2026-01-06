import { useState } from "react";

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <nav className="navbar glass">
      <h1>AnimeLibrary</h1>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Pretraži anime..."
          className="search-input"
        />
        <button type="submit" className="search-btn">Pretraži</button>
      </form>
    </nav>
  );
}
