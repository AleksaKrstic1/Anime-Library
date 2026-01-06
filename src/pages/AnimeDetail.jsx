import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAnimeDetails, getAnimeCharacters } from "../services/jikanApi";
import CharacterSlider from "../components/CharacterSlider";

export default function AnimeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [anime, setAnime] = useState(null);
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const animeData = await getAnimeDetails(id);
      setAnime(animeData);

      const charData = await getAnimeCharacters(id);
      setCharacters(charData);
    };
    fetchData();
  }, [id]);

  const formatDate = (dateString) => {
    if (!dateString) return null;

    const date = new Date(dateString);
    return {
      year: date.getFullYear(),
      formatted: date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
      }),
    };
  };

  if (!anime)
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "#0B3D91" }}>
        Loading...
      </div>
    );

  const from = formatDate(anime.aired?.from);
  const to = formatDate(anime.aired?.to);

  return (
    <div
      style={{
        background: "linear-gradient(to bottom, #A3DFF2, #FFFFFF)",
        minHeight: "100vh",
        padding: "40px 15px",
        display: "flex",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: "950px", width: "100%", textAlign: "center" }}>
        {/* Nazad */}
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "10px 22px",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#FFB347",
            color: "#0B3D91",
            fontWeight: "bold",
            boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
            marginBottom: "30px",
          }}
        >
          Nazad
        </button>

        {/* Naslov */}
        <h1 style={{ color: "#0B3D91", marginBottom: "25px" }}>
          {anime.title}
        </h1>

        {/* Slika */}
        <img
          src={anime.images.jpg.large_image_url}
          alt={anime.title}
          style={{
            width: "100%",
            maxWidth: "420px",
            borderRadius: "18px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.35)",
            marginBottom: "35px",
          }}
        />

        {/*  OPIS BOX */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: "20px",
            padding: "25px 30px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            marginBottom: "25px",
            textAlign: "left",
          }}
        >
          <h3 style={{ color: "#0B3D91", marginBottom: "10px" }}>
            O animeu
          </h3>

          <p
            style={{
              color: "#555",
              fontSize: "15px",
              lineHeight: "1.7",
            }}
          >
            {anime.synopsis}
          </p>
        </div>

        {/* Datumi */}
        <div
          style={{
            background: "#f9fbff",
            borderRadius: "14px",
            padding: "15px 20px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
            marginBottom: "40px",
          }}
        >
          <p style={{ fontWeight: "bold", color: "#0B3D91", margin: "5px 0" }}>
            Početak:{" "}
            <span style={{ fontWeight: "normal", color: "#555" }}>
              {from ? `${from.year} (${from.formatted})` : "Nepoznato"}
            </span>
          </p>

          <p style={{ fontWeight: "bold", color: "#0B3D91", margin: "5px 0" }}>
            Kraj:{" "}
            <span style={{ fontWeight: "normal", color: "#555" }}>
              {to ? `${to.year} (${to.formatted})` : "U toku"}
            </span>
          </p>
        </div>

        {/*  KARAKTERI BOX */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: "22px",
            padding: "30px 20px",
            boxShadow: "0 12px 35px rgba(0,0,0,0.18)",
          }}
        >
          <h2 style={{ color: "#0B3D91", marginBottom: "20px" }}>
            Karakteri
          </h2>

          {characters.length > 0 ? (
            <CharacterSlider characters={characters} />
          ) : (
            <p style={{ color: "#555" }}>Nema prikazanih karaktera.</p>
          )}
        </div>
      </div>
    </div>
  );
}
