import React from "react";
import { AnimeListItem } from "../types/types";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

type CardAnimeProps = {
    anime?: AnimeListItem & {
        synopsis?: string;
        type?: string;
        score?: number;
    };
    loading?: boolean;
};

const CardAnime: React.FC<CardAnimeProps> = ({ anime, loading = false }) => {
    const navigate = useNavigate();

    if (loading) {
        return (
            <div className="animate-pulse bg-gray-800 rounded-3xl w-full aspect-[2/3] shadow-md relative overflow-hidden">
                <div className="absolute inset-0 bg-gray-700/50"></div>
                <div className="absolute bottom-4 left-4 right-4 h-6 bg-gray-600 rounded-md"></div>
                <div className="absolute bottom-14 left-4 w-16 h-4 bg-gray-600 rounded-md"></div>
            </div>
        );
    }

    const handleClick = () => {
        if (anime) navigate(`/anime/${anime.mal_id}`);
    };

    if (!anime) return null;

    return (
        <div
            onClick={handleClick}
            className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ease-in-out cursor-pointer transform hover:-translate-y-2 hover:scale-[1.02] border border-white/10">
            <div className="relative w-full h-64 overflow-hidden">
                <img
                    src={anime.images.jpg.image_url}
                    alt={anime.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-[1deg]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <div className="absolute bottom-0 p-4 text-white text-sm backdrop-blur-sm bg-black/30 rounded-t-2xl min-h-[70px]">
                        <p className="line-clamp-3 text-gray-200 leading-relaxed">
                            {anime.synopsis
                                ? anime.synopsis.slice(0, 130) + "..."
                                : "No synopsis available."}
                        </p>
                    </div>
                </div>

                <span className="absolute top-3 left-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-xs font-semibold px-3 py-1 rounded-full text-white shadow-md">
                    {anime.type || "Series"}
                </span>

                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full flex items-center space-x-1 text-yellow-300 text-sm font-semibold">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span>{anime.score?.toFixed(1) || "N/A"}</span>
                </div>
            </div>

            <div className="p-4 flex flex-col justify-between gap-3 relative z-10 min-h-[110px]">
                <h3 className="text-white text-lg font-bold leading-tight tracking-tight group-hover:text-purple-300 transition-colors line-clamp-2">
                    {anime.title.length > 55
                        ? anime.title.slice(0, 55) + "..."
                        : anime.title}
                </h3>

                <div className="flex justify-between items-center text-sm font-medium text-gray-400">
                    <span className="flex items-center space-x-1">
                        <span role="img" aria-label="calendar">📅</span>
                        <span>{anime.year ? anime.year : "—"}</span>
                    </span>
                    <span className="text-gray-500 italic group-hover:text-gray-300 transition">
                        Details →
                    </span>
                </div>
            </div>

            <div className="absolute inset-0 rounded-3xl ring-2 ring-transparent group-hover:ring-purple-500/40 group-hover:shadow-[0_0_25px_rgba(168,85,247,0.2)] transition-all duration-500 pointer-events-none"></div>
            <div className="absolute -inset-1 bg-gradient-to-tr from-purple-500/20 to-pink-500/10 blur-xl opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none"></div>
        </div>
    );
};

export default CardAnime;
