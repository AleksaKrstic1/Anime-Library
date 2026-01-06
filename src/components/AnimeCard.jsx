import { useNavigate } from "react-router-dom";

export default function AnimeCard({ anime }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/anime/${anime.mal_id}`)}
      className="anime-card glass"
    >
      <div className="img-wrap">
        <img src={anime.images.jpg.image_url} alt={anime.title} />
        <div className="shine"></div>
      </div>
      <div className="card-content">
        <h3>{anime.title}</h3>
      </div>
    </div>
  );
}
