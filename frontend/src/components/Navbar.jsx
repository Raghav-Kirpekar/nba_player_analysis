import { Trophy, ArrowLeft } from 'lucide-react';

export default function Navbar({ onBack, showBack }) {
    return (
        <header className="bg-nba-blue text-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <div
                    className="flex items-center space-x-2 cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={onBack}
                >
                    <Trophy className="w-8 h-8 text-nba-red" />
                    <h1 className="text-xl font-bold tracking-tighter uppercase">NBA Analytics</h1>
                </div>
                {showBack && (
                    <button
                        onClick={onBack}
                        className="flex items-center space-x-1 text-sm bg-nba-red hover:bg-red-700 text-white px-4 py-1.5 rounded shadow transition-colors font-semibold uppercase tracking-wide"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Search</span>
                    </button>
                )}
            </div>
        </header>
    );
}
