import axios from "axios";
import { AnimeDetailResponse, AnimeListResponse } from "../types/types";

const BASE_URL = "https://api.jikan.moe/v4/anime";

// Get All data
export const getDefaultAnimeList = async (
  page: number = 1,
  signal?: AbortSignal
): Promise<AnimeListResponse> => {
  const res = await axios.get(`${BASE_URL}?page=${page}`, { signal });
  return res.data as AnimeListResponse;
};

// Get data by Query
export const getAnimeList = async (
  query: string,
  page: number = 1,
  signal?: AbortSignal
): Promise<AnimeListResponse> => {
  const url = `${BASE_URL}?q=${encodeURIComponent(query)}&page=${page}`;
  const res = await axios.get(url, { signal });
  return res.data as AnimeListResponse;
};

// Get data by Id
export const getAnimeDetail = async (
  id: number,
  signal?: AbortSignal
): Promise<AnimeDetailResponse> => {
  const res = await axios.get(`${BASE_URL}/${id}`, { signal });
  return res.data as AnimeDetailResponse;
};
