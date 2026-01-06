import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function CharacterSlider({ characters }) {
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(5);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 600) setPerPage(1);
      else if (window.innerWidth < 900) setPerPage(3);
      else setPerPage(5);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.ceil(characters.length / perPage);
  const start = page * perPage;
  const end = start + perPage;
  const visibleCharacters = characters.slice(start, end);

  return (
    <div style={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 0}
        style={{
          fontSize: "24px",
          marginRight: "10px",
          cursor: "pointer",
          backgroundColor: "transparent",
          border: "none"
        }}
      >{"<"}</button>

      <div style={{
        display: "flex",
        overflowX: "hidden",
        gap: "15px",
        flex: 1,
        transition: "all 0.5s"
      }}>
        {visibleCharacters.map(char => (
          <div
            key={char.character.mal_id}
            onClick={() => navigate(`/character/${char.character.mal_id}`)}
            style={{
              cursor: "pointer",
              textAlign: "center",
              minWidth: "120px",
              transition: "transform 0.3s"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <img
              src={char.character.images.jpg.image_url}
              alt={char.character.name}
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                objectFit: "cover",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
              }}
            />
            <p style={{ marginTop: "5px", color: "#333", fontWeight: "bold" }}>{char.character.name}</p>
          </div>
        ))}
      </div>

      <button
        onClick={() => setPage(page + 1)}
        disabled={page >= totalPages - 1}
        style={{
          fontSize: "24px",
          marginLeft: "10px",
          cursor: "pointer",
          backgroundColor: "transparent",
          border: "none"
        }}
      >{">"}</button>
    </div>
  );
}
