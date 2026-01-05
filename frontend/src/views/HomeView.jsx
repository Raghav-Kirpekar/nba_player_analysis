// import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';

export default function HomeView({ players, onSelectPlayer, onQuickAccess }) {
    const topPlayers = ["LeBron James", "Stephen Curry", "Kevin Durant", "Giannis Antetokounmpo", "Luka Doncic"];

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-12">
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center space-y-4"
            >
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-nba-navy">
                    STATS <span className="text-nba-red">REDEFINED</span>
                </h2>
                <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
                    Professional grade analytics for the modern game.
                </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="w-full flex justify-center"
            >
                <SearchBar players={players} onSelectPlayer={onSelectPlayer} />
            </motion.div>

            {/* Quick Access Tabs */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="space-y-4 text-center relative z-10"
            >
                <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Trending Stars</p>
                <div className="flex flex-wrap justify-center gap-3">
                    {topPlayers.map((name, index) => (
                        <motion.button
                            key={name}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            onClick={() => onQuickAccess(name)}
                            className="px-5 py-2 bg-white hover:bg-nba-blue hover:text-white border border-slate-200 rounded-full text-sm font-bold text-slate-600 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                        >
                            {name}
                        </motion.button>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
