import { useEffect, useState } from "react";
import { getTopAnime, searchAnime } from "../services/jikanApi";
import AnimeCard from "../components/AnimeCard";
import Navbar from "../components/Navbar";

export default function AnimeList() {
  const [animeList, setAnimeList] = useState([]);
  const [sortType, setSortType] = useState("title");

  useEffect(() => {
    const fetchAnime = async () => {
      const data = await getTopAnime();
      setAnimeList(data.slice(0, 20));
    };
    fetchAnime();
  }, []);

  const handleSearch = async (query) => {
    const data = await searchAnime(query);
    setAnimeList(data.slice(0, 20));
  };

  const sortedAnime = [...animeList].sort((a, b) => {
    if (sortType === "title") return a.title.localeCompare(b.title);
    if (sortType === "year")
      return (a.aired.from || "").localeCompare(b.aired.from || "");
    return 0;
  });

  return (
    <div className="anime-page">
      <Navbar onSearch={handleSearch} />

      <div className="controls glass">
        <label>Sortiraj po:</label>
        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
        >
          <option value="title">Naslov</option>
          <option value="year">Godina početka</option>
        </select>
      </div>

      <div className="grid">
        {sortedAnime.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </div>
  );
}
