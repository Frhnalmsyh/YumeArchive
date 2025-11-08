import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hook/hook";
import { fetchAnimeDetail, clearDetail } from "../features/animeSlice";
import { Helmet } from "react-helmet";
import { ArrowLeft, Star, Users, Heart } from "lucide-react";
import bg from "../assets/bg.jpg";

const AnimeDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { detail: anime, loading, error } = useAppSelector((state) => state.anime);

    const [showFullSynopsis, setShowFullSynopsis] = useState(false);

    useEffect(() => {
        if (!id) return;
        const controller = new AbortController();
        dispatch(fetchAnimeDetail({ id: Number(id), signal: controller.signal }));
        return () => {
            controller.abort();
            dispatch(clearDetail());
        };
    }, [dispatch, id]);

    const InfoCard = ({
        icon: Icon,
    }: {
        icon: React.FC<any>;
        value: string | number;
        label: string;
    }) => (
        <div className="flex flex-col items-center bg-white/5 p-3 rounded-xl border border-white/10 shadow-md animate-pulse">
            <Icon size={20} className="text-purple-400 mb-1" />
            <span className="bg-gray-700 h-5 w-12 rounded-md mt-1" />
            <span className="bg-gray-600 h-3 w-10 rounded mt-1" />
        </div>
    );

    if (loading || !anime) {
        return (
            <div className="min-h-screen relative bg-gray-950 text-gray-200 overflow-hidden">
                <Helmet>
                    <title>Loading — YumeArchive</title>
                </Helmet>
                <div
                    className="absolute inset-0 bg-gray-900/60 backdrop-blur-md"
                    style={{ backgroundImage: `url(${bg})`, backgroundSize: "cover" }}
                />
                <nav className="sticky top-0 z-20 bg-gray-950/90 backdrop-blur-lg border-b border-white/10 px-10 py-4 flex justify-between items-center">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition"
                    >
                        <ArrowLeft size={20} /> Back
                    </button>
                    <h1 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">
                        YumeArchive
                    </h1>
                </nav>

                <main className="relative z-10 max-w-6xl mx-auto px-6 py-12 space-y-10">
                    <div className="flex flex-col lg:flex-row gap-8 bg-white/5 rounded-3xl p-6 border border-white/10 shadow-xl backdrop-blur-md animate-pulse">
                        <div className="flex-shrink-0 mx-auto lg:mx-0 bg-gray-700 rounded-3xl w-64 h-96" />

                        <div className="flex-1 flex flex-col space-y-5 lg:space-y-6">
                            <div className="space-y-2">
                                <div className="h-8 bg-gray-700 w-3/4 rounded-md" />
                                <div className="h-5 bg-gray-600 w-1/2 rounded-md" />
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <InfoCard icon={Star} value="N/A" label="Score" />
                                <InfoCard icon={Users} value="N/A" label="Members" />
                                <InfoCard icon={Heart} value="N/A" label="Favorites" />
                                <InfoCard icon={() => <span>#</span>} value="N/A" label="Rank" />
                            </div>

                            <div className="mt-4 space-y-2">
                                <div className="h-6 bg-gray-700 w-32 rounded-md" />
                                <div className="h-4 bg-gray-600 w-full rounded-md" />
                                <div className="h-4 bg-gray-600 w-5/6 rounded-md" />
                                <div className="h-4 bg-gray-600 w-3/4 rounded-md" />
                            </div>

                            <div className="flex flex-wrap gap-2 mt-3">
                                {Array.from({ length: 5 }).map((_, idx) => (
                                    <div
                                        key={idx}
                                        className="h-6 w-16 bg-gray-700 rounded-full animate-pulse"
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 bg-white/5 rounded-3xl p-4 border border-white/10 shadow-lg backdrop-blur-md">
                        <div className="h-64 md:h-80 bg-gray-700 rounded-xl w-full animate-pulse" />
                    </div>
                </main>

                <footer className="py-6 text-center text-sm text-gray-500 border-t border-gray-800/40 mt-12 bg-gray-950/50">
                    © {new Date().getFullYear()} <span className="text-purple-400 font-semibold">YumeArchive</span>
                </footer>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-gray-300">
                <p className="text-red-400 mb-4 text-lg font-medium">{error}</p>
                <button
                    onClick={() => navigate("/")}
                    className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition font-semibold text-white"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen text-white overflow-x-hidden bg-gray-950">
            <Helmet>
                <title>{anime.title} — YumeArchive</title>
                <meta name="description" content={anime.synopsis || "Anime detail page"} />
                <meta property="og:title" content={anime.title} />
                <meta property="og:image" content={anime.images?.jpg?.image_url} />
            </Helmet>

            <div
                className="absolute inset-0 bg-fixed bg-cover bg-center blur-sm"
                style={{ backgroundImage: `url(${anime.images.jpg.image_url || bg})` }}
            />
            <div className="absolute inset-0 bg-gray-950/80 backdrop-blur-md" />
            <nav className="sticky top-0 z-20 bg-gray-950/90 backdrop-blur-lg border-b border-white/10 px-10 py-4 flex justify-between items-center">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition"
                >
                    <ArrowLeft size={20} /> Back
                </button>
                <h1 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">
                    YumeArchive
                </h1>
            </nav>

            <main className="relative z-10 max-w-6xl mx-auto px-6 py-12 space-y-10">
                <div className="flex flex-col lg:flex-row gap-8 bg-white/5 rounded-3xl p-6 border border-white/10 shadow-xl backdrop-blur-md">
                    <div className="flex-shrink-0 mx-auto lg:mx-0">
                        <img
                            src={anime.images.jpg.large_image_url || bg}
                            alt={anime.title}
                            className="w-64 h-auto rounded-3xl shadow-lg object-cover border border-white/20"
                            loading="eager"
                        />
                    </div>

                    <div className="flex-1 flex flex-col space-y-5 lg:space-y-6">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-purple-300">{anime.title}</h1>
                            {anime.title_english && (
                                <p className="text-gray-400 italic mt-1">{anime.title_english}</p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="flex flex-col items-center bg-white/5 p-3 rounded-xl border border-white/10 shadow-md">
                                <Star size={20} className="text-purple-400 mb-1" />
                                <span className="text-white font-bold">{anime.score?.toFixed(2) || "N/A"}</span>
                                <span className="text-gray-400 text-xs uppercase">Score</span>
                            </div>
                            <div className="flex flex-col items-center bg-white/5 p-3 rounded-xl border border-white/10 shadow-md">
                                <Users size={20} className="text-purple-400 mb-1" />
                                <span className="text-white font-bold">{anime.members?.toLocaleString() || "N/A"}</span>
                                <span className="text-gray-400 text-xs uppercase">Members</span>
                            </div>
                            <div className="flex flex-col items-center bg-white/5 p-3 rounded-xl border border-white/10 shadow-md">
                                <Heart size={20} className="text-purple-400 mb-1" />
                                <span className="text-white font-bold">{anime.favorites?.toLocaleString() || "N/A"}</span>
                                <span className="text-gray-400 text-xs uppercase">Favorites</span>
                            </div>
                            <div className="flex flex-col items-center bg-white/5 p-3 rounded-xl border border-white/10 shadow-md">
                                <span className="text-sm font-bold text-purple-400 mb-1">#</span>
                                <span className="text-white font-bold">{anime.rank || "N/A"}</span>
                                <span className="text-gray-400 text-xs uppercase">Rank</span>
                            </div>
                        </div>

                        <div className="mt-4">
                            <h2 className="text-xl font-bold text-purple-300 mb-1">Synopsis</h2>
                            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                                {showFullSynopsis || anime.synopsis!.length < 300
                                    ? anime.synopsis
                                    : anime.synopsis!.slice(0, 300) + "..."}
                                {anime.synopsis!.length > 300 && (
                                    <button
                                        onClick={() => setShowFullSynopsis(!showFullSynopsis)}
                                        className="ml-2 text-purple-400 hover:underline"
                                    >
                                        {showFullSynopsis ? "Show less" : "Read more"}
                                    </button>
                                )}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-3">
                            {[...(anime.genres || []), ...(anime.themes || []), ...(anime.demographics || [])].map(
                                (item, index) => (
                                    <span
                                        key={item.mal_id || index}
                                        className="px-3 py-1 text-sm font-medium rounded-full bg-purple-600/70 text-white shadow-md hover:bg-purple-500/90 transition border border-purple-400/50"
                                    >
                                        {item.name}
                                    </span>
                                )
                            )}
                        </div>
                    </div>
                </div>

                {anime.trailer?.embed_url && (
                    <div className="mt-6 bg-white/5 rounded-3xl p-4 border border-white/10 shadow-lg backdrop-blur-md">
                        <h2 className="text-xl font-bold text-purple-300 mb-2">Trailer</h2>
                        <iframe
                            className="w-full h-64 md:h-80 rounded-xl shadow-lg"
                            src={anime.trailer.embed_url}
                            title={`${anime.title} trailer`}
                            allowFullScreen
                        />
                    </div>
                )}
            </main>

            <footer className="py-6 text-center text-sm text-gray-500 border-t border-gray-800/40 mt-12 bg-gray-950/50">
                © {new Date().getFullYear()} <span className="text-purple-400 font-semibold">YumeArchive</span>
            </footer>
        </div>
    );
};

export default AnimeDetail;
