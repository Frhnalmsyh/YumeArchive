import React, { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { Helmet } from "react-helmet";
import { useAppDispatch, useAppSelector } from "../hook/hook";
import { fetchAnimeList, fetchDefaultAnimeList } from "../features/animeSlice";
import CardAnime from "../components/Cardanime";
import bg from "../assets/bg.jpg";
import { Search, ChevronLeft, ChevronRight, Filter, SortAsc } from "lucide-react";

const SkeletonCard: React.FC = () => (
    <div className="bg-gray-800 animate-pulse rounded-xl w-full aspect-[2/3] shadow-md"></div>
);

const SearchAnime: React.FC = () => {
    const dispatch = useAppDispatch();
    const { list, loading, error, pagination } = useAppSelector((state) => state.anime);

    const [query, setQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState(query);
    const [page, setPage] = useState(1);
    const [sortOption, setSortOption] = useState<"score" | "year" | "default">("default");
    const [typeFilter, setTypeFilter] = useState<string>("All");

    const abortControllerRef = useRef<AbortController | null>(null);

    //Debounce 
    useEffect(() => {
        const handler = setTimeout(() => {
            setPage(1);
            setDebouncedQuery(query);
        }, 250);
        return () => clearTimeout(handler);
    }, [query]);

    //Fetch Data
    useEffect(() => {
        abortControllerRef.current?.abort();
        const controller = new AbortController();
        abortControllerRef.current = controller;

        const trimmed = debouncedQuery.trim();
        if (trimmed === "") {
            dispatch(fetchDefaultAnimeList({ page, signal: controller.signal }));
        } else {
            dispatch(fetchAnimeList({ query: trimmed, page, signal: controller.signal }));
        }

        return () => controller.abort();
    }, [dispatch, debouncedQuery, page]);

    //Filter + Sort
    const filteredList = useMemo(() => {
        let result = [...list];
        if (typeFilter !== "All") result = result.filter((a) => a.type === typeFilter);
        if (sortOption === "score") result.sort((a, b) => (b.score || 0) - (a.score || 0));
        else if (sortOption === "year") result.sort((a, b) => (b.year || 0) - (a.year || 0));
        return result;
    }, [list, sortOption, typeFilter]);

    // 🔹 Pagination
    const handlePageChange = useCallback((newPage: number) => {
        if (newPage < 1) return;
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    const hasNextPage = !!pagination?.has_next_page;
    const showOverlay = loading || list.length === 0;

    const isFilteredEmpty = filteredList.length === 0 && !loading && !error;
    const disablePagination = isFilteredEmpty || loading;

    return (
        <div className="relative min-h-screen text-white overflow-hidden">
            <Helmet>
                <title>YumeArchive — Discover. Archive. Dream.</title>
                <meta
                    name="description"
                    content="Explore and archive your favorite anime from across generations. Find trending, top-rated, and classic titles in one dreamy place — YumeArchive."
                />
                <meta property="og:title" content="YumeArchive" />
                <meta property="og:description" content="Discover, archive, and dream through anime." />
                <meta property="og:image" content={bg} />
                <meta name="theme-color" content="#a855f7" />
                <link rel="icon" href="/favicon.ico" />
            </Helmet>

            <div
                className="absolute inset-0 bg-fixed bg-cover bg-center transition-opacity duration-700"
                style={{ backgroundImage: `url(${bg})` }}
                aria-label="Background illustration"
            ></div>


            <div
                className={`absolute inset-0 transition-all duration-700 ${showOverlay ? "bg-gray-900/80 backdrop-blur-sm" : "bg-gray-900/60 backdrop-blur-0"
                    }`}
            ></div>

            <div className="relative z-10">
                <header className="py-16 text-center border-b border-gray-800/50">
                    <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 drop-shadow-[0_0_25px_rgba(168,85,247,0.3)]">
                        YumeArchive
                    </h1>
                    <p className="text-gray-300 mt-4 text-md md:text-lg max-w-2xl mx-auto font-light italic">
                        Discover. Archive. Dream.
                    </p>
                </header>

                <div className="flex justify-center -mt-8 mb-16 px-4 relative">
                    <div className="flex w-full sm:w-2/3 lg:w-1/2 bg-white/10 backdrop-blur-md rounded-3xl shadow-lg overflow-hidden border border-white/20 focus-within:ring-4 focus-within:ring-purple-400/40 transition">
                        <Search className="text-gray-400 w-6 h-6 mx-4 my-auto" />
                        <input
                            type="text"
                            placeholder="Search anime titles..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="flex-1 px-2 py-4 text-white placeholder-gray-400 bg-transparent focus:outline-none text-lg"
                        />
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 pb-20">
                    {error && (
                        <div className="text-center bg-red-900/40 p-4 rounded-lg border border-red-700 mx-auto max-w-lg">
                            <p className="text-red-300 text-lg font-medium">🚨 {error}</p>
                        </div>
                    )}

                    {!loading && !error && list.length === 0 && debouncedQuery.trim() !== "" && (
                        <div className="text-center text-gray-400 mt-20">
                            <p className="text-lg font-medium">
                                No results found for <span className="text-pink-400">"{debouncedQuery}"</span>.
                            </p>
                            <p className="text-sm mt-2">Try searching another anime title.</p>
                        </div>
                    )}

                    {isFilteredEmpty && list.length > 0 && (
                        <div className="text-center text-gray-400 mt-20">
                            <p className="text-lg font-medium">
                                No anime match this filter (<span className="text-pink-400">{typeFilter}</span>).
                            </p>
                        </div>
                    )}

                    <h2 className="text-2xl font-bold mb-6 text-gray-200 border-b border-gray-800 pb-2">
                        {debouncedQuery.trim() ? (
                            <>Results for <span className="text-purple-400 italic">"{debouncedQuery}"</span></>
                        ) : (
                            <>Trending Anime</>
                        )}
                    </h2>

                    <div className="flex flex-col sm:flex-row justify-between items-center mb-10 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-lg">
                        <div className="flex items-center gap-3 mb-3 sm:mb-0">
                            <Filter className="text-purple-300 w-5 h-5" />
                            <label className="text-sm text-gray-400">Filter Type:</label>
                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                            >
                                <option>All</option>
                                <option>TV</option>
                                <option>Movie</option>
                                <option>OVA</option>
                                <option>ONA</option>
                                <option>Special</option>
                            </select>
                        </div>

                        <div className="flex items-center gap-3">
                            <SortAsc className="text-pink-300 w-5 h-5" />
                            <label className="text-sm text-gray-400">Sort By:</label>
                            <select
                                value={sortOption}
                                onChange={(e) =>
                                    setSortOption(e.target.value as "default" | "score" | "year")
                                }
                                className="bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
                            >
                                <option value="default">Default</option>
                                <option value="score">Highest Score</option>
                                <option value="year">Newest Year</option>
                            </select>
                        </div>
                    </div>


                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {loading
                            ? Array.from({ length: 10 }).map((_, idx) => <SkeletonCard key={idx} />)
                            : filteredList.map((anime) => (
                                <div
                                    key={anime.mal_id}
                                    className="hover:scale-105 hover:shadow-2xl transition-transform duration-300"
                                >
                                    <CardAnime anime={anime} loading={loading} />
                                </div>
                            ))}
                    </div>


                    {!loading && !isFilteredEmpty && (
                        <div className="flex justify-center items-center gap-4 mt-10">
                            <button
                                onClick={() => handlePageChange(page - 1)}
                                disabled={page === 1 || disablePagination}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition ${page === 1 || disablePagination
                                    ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                                    : "bg-indigo-600 hover:bg-indigo-700"
                                    }`}
                            >
                                <ChevronLeft size={18} /> Prev
                            </button>

                            <span className="text-gray-300 text-sm">
                                Page {page} / {pagination?.last_visible_page ?? "?"}
                            </span>

                            <button
                                onClick={() => handlePageChange(page + 1)}
                                disabled={!hasNextPage || disablePagination}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition ${!hasNextPage || disablePagination
                                    ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                                    : "bg-indigo-600 hover:bg-indigo-700"
                                    }`}
                            >
                                Next <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </div>
                <footer className="py-8 text-center text-sm text-gray-500 border-t border-gray-800/40 mt-16 backdrop-blur-sm bg-white/5">
                    <p className="text-gray-400">
                        © {new Date().getFullYear()} <span className="text-purple-400 font-semibold">YumeArchive</span>.
                    </p>
                    <p className="text-xs mt-2 text-gray-500 italic">“Preserving the dreams of anime.”</p>
                </footer>
            </div>
        </div>
    );
};

export default SearchAnime;
