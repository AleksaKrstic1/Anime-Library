import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AnimeList from "./pages/AnimeList";
import AnimeDetail from "./pages/AnimeDetail";
import CharacterDetail from "./pages/CharacterDetail";

function App() {
  return (
    <Router>
      <Routes>
        {/* Glavna lista animea */}
        <Route path="/" element={<AnimeList />} />

        {/* Detalji animea */}
        <Route path="/anime/:id" element={<AnimeDetail />} />

        {/* Detalji karaktera */}
        <Route path="/character/:id" element={<CharacterDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
