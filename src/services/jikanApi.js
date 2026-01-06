import axios from "axios";

const BASE_URL = "https://api.jikan.moe/v4";

export const getTopAnime = async () => {
  const response = await axios.get(`${BASE_URL}/top/anime`);
  return response.data.data;
};

export const searchAnime = async (query) => {
  const response = await axios.get(`${BASE_URL}/anime`, { params: { q: query, limit: 20 } });
  return response.data.data;
};

export const getAnimeDetails = async (id) => {
  const response = await axios.get(`${BASE_URL}/anime/${id}/full`);
  return response.data.data;
};

export const getAnimeCharacters = async (id) => {
  const response = await axios.get(`${BASE_URL}/anime/${id}/characters`);
  return response.data.data;
};

export const getCharacterDetails = async (id) => {
  const response = await axios.get(`${BASE_URL}/characters/${id}/full`);
  return response.data.data;
};
