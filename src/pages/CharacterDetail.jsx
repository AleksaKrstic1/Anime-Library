import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCharacterDetails } from "../services/jikanApi";

export default function CharacterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getCharacterDetails(id);
      setCharacter(data);
    };
    fetchData();
  }, [id]);

  if (!character)
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "#0B3D91" }}>
        Loading...
      </div>
    );

  return (
    <div
      style={{
        background: "linear-gradient(to bottom, #A3DFF2, #FFFFFF)",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div style={{ width: "100%", maxWidth: "900px" }}>
        {/* Nazad */}
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "10px 20px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#FFB347",
            color: "#0B3D91",
            fontWeight: "bold",
            boxShadow: "0 3px 10px rgba(0,0,0,0.3)",
            marginBottom: "25px",
          }}
        >
          Nazad
        </button>

        {/* CARD – Karakter */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "20px",
            padding: "25px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <h1 style={{ color: "#0B3D91", marginBottom: "20px" }}>
            {character.name}
          </h1>

          <img
            src={character.images.jpg.image_url}
            alt={character.name}
            style={{
              width: "220px",
              height: "220px",
              borderRadius: "50%",
              objectFit: "cover",
              boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
              marginBottom: "20px",
            }}
          />

          <p
            style={{
              color: "#555",
              fontSize: "15px",
              lineHeight: "1.6",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            {character.about || "Opis nije dostupan."}
          </p>
        </div>

        {/* CARD – Glumci */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "20px",
            padding: "25px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              color: "#0B3D91",
              marginBottom: "25px",
            }}
          >
            Glumci
          </h2>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            {character.voices.length > 0 ? (
              character.voices.map((voice) => (
                <div
                  key={voice.person.mal_id}
                  style={{
                    width: "140px",
                    textAlign: "center",
                    backgroundColor: "#F9F9F9",
                    borderRadius: "15px",
                    padding: "12px",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
                  }}
                >
                  <img
                    src={voice.person.images.jpg.image_url}
                    alt={voice.person.name}
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      marginBottom: "8px",
                    }}
                  />
                  <p
                    style={{
                      fontWeight: "bold",
                      color: "#0B3D91",
                      margin: "4px 0",
                      fontSize: "14px",
                    }}
                  >
                    {voice.person.name}
                  </p>
                  <p style={{ fontSize: "13px", color: "#555" }}>
                    {voice.language}
                  </p>
                </div>
              ))
            ) : (
              <p style={{ color: "#555" }}>Nema dostupnih glumaca.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
