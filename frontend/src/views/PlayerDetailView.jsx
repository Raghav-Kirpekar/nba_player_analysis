// import { motion } from 'framer-motion';
import PlayerCard from '../components/PlayerCard';
import Dashboard from '../components/Dashboard';
import AdvancedStats from '../components/AdvancedStats';
import StatGraph from '../components/StatGraph';

export default function PlayerDetailView({ player, loading, allPlayers }) {
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200 border-t-nba-blue"></div>
                <p className="text-slate-500 font-medium">Crunching the numbers...</p>
            </div>
        );
    }

    if (!player) return null;

    // Find player name from the full list if needed, or use ID
    // The API response for single player might differ, but assuming it has stats
    const playerName = allPlayers.find(p => p.id === player.stats[0]?.PLAYER_ID)?.full_name || "Player Stats";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            {/* Player Header */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
                <div className="h-24 w-24 bg-nba-navy rounded-full flex items-center justify-center text-4xl shadow-lg border-4 border-white ring-2 ring-slate-100">
                    🏀
                </div>
                <div className="text-center md:text-left">
                    <h2 className="text-4xl md:text-5xl font-black text-nba-navy tracking-tight">{playerName}</h2>
                    <div className="flex items-center justify-center md:justify-start space-x-3 mt-2">
                        <span className="bg-nba-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Active Roster</span>
                        <span className="text-slate-500 font-medium">NBA Career Statistics</span>
                    </div>
                </div>
            </div>

            {/* Dashboard Grid */}
            <div className="space-y-6">
                <AdvancedStats stats={player.advanced} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Stats Panel */}
                    <div className="lg:col-span-2 space-y-6">
                        <PlayerCard data={player} team={player.team} />
                        <StatGraph advancedStats={player.advanced} careerStats={player.stats} />
                    </div>
                    {/* Trends Panel */}
                    <div className="lg:col-span-1">
                        <Dashboard trends={player.trends} />
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
