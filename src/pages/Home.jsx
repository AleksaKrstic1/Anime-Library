import { useEffect, useState } from "react";
import Header from "../components/Header";
import { getTopAnime } from "../services/jikanApi";
import { Link } from "react-router-dom";


function Home() {
  const [animeList, setAnimeList] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("title");

  useEffect(() => {
    getTopAnime().then((data) => {
      setAnimeList(data);
    });
  }, []);

  const filteredAnime = animeList
    .filter((anime) =>
      anime.title.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "title") {
        return a.title.localeCompare(b.title);
      }
      if (sort === "year") {
        return (a.year || 0) - (b.year || 0);
      }
      return 0;
    });

  return (
    <>
      <Header search={search} setSearch={setSearch} />

      <div className="controls">
        <select onChange={(e) => setSort(e.target.value)}>
          <option value="title">Sortiraj po naslovu</option>
          <option value="year">Sortiraj po godini početka</option>
        </select>
      </div>

      <div className="grid">
        {filteredAnime.map((anime) => (
          <div key={anime.mal_id} className="card">
            <img src={anime.images.jpg.image_url} alt={anime.title} />
            <h3>{anime.title}</h3>
            <Link to={`/anime/${anime.mal_id}`}>
              <button>Detalji</button>
            </Link>

          </div>
        ))}
      </div>
    </>
  );
}

export default Home;
