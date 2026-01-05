import { useState, useEffect, useRef, useMemo } from 'react';
import { Search, Loader2, User } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

export default function SearchBar({ onSelectPlayer, players }) {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsFocused(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);

    const filteredPlayers = useMemo(() => {
        if (!query) return [];
        const lowerQuery = query.toLowerCase();
        return players.filter(p =>
            p.full_name.toLowerCase().includes(lowerQuery)
        );
    }, [query, players]);

    const handleSelect = (playerId) => {
        onSelectPlayer(playerId);
        setQuery('');
        setIsFocused(false);
    };

    return (
        <div className="w-full max-w-3xl relative z-20" ref={wrapperRef}>
            <div className="relative group">
                {/* Decorative Gradient */}
                <div className={`absolute -inset-1 bg-gradient-to-r from-nba-blue to-nba-red rounded-lg blur opacity-25 transition duration-1000 group-hover:duration-200 pointer-events-none ${isFocused ? 'opacity-75' : ''}`}></div>

                <div className="relative flex items-center">
                    <Search className="absolute left-4 w-6 h-6 text-slate-400 pointer-events-none" />
                    <input
                        type="text"
                        placeholder="Search Player Name..."
                        className="w-full bg-white text-slate-900 border-2 border-slate-200 rounded-lg pl-12 pr-4 py-4 text-xl font-semibold focus:outline-none focus:border-nba-blue focus:ring-4 focus:ring-nba-blue/10 shadow-xl placeholder-slate-400 transition-all"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                    />
                </div>
            </div>

            {/* Search Results Dropdown */}
            <AnimatePresence>
                {isFocused && query && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute w-full mt-2 bg-white rounded-lg border border-slate-200 shadow-2xl max-h-80 overflow-y-auto z-50"
                    >
                        {filteredPlayers.length > 0 ? (
                            filteredPlayers.map(player => (
                                <div
                                    key={player.id}
                                    onClick={() => handleSelect(player.id)}
                                    className="px-6 py-4 hover:bg-slate-50 cursor-pointer flex items-center justify-between transition-colors border-b border-slate-100 last:border-0 group"
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className="bg-slate-100 p-2 rounded-full text-slate-500 group-hover:bg-nba-blue group-hover:text-white transition-colors">
                                            <User size={20} />
                                        </div>
                                        <span className="font-bold text-lg text-slate-700 group-hover:text-nba-blue transition-colors">{player.full_name}</span>
                                    </div>
                                    <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">ID: {player.id}</span>
                                </div>
                            ))
                        ) : (
                            <div className="p-6 text-center text-slate-500 font-medium">
                                No players found matching "{query}"
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
