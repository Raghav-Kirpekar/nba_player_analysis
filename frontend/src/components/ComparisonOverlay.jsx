import React from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import OmniSearch from './OmniSearch';

const ComparisonOverlay = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-2xl bg-bg-surface border border-slate-700 rounded-2xl shadow-2xl p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-text-muted hover:text-text-primary rounded-full hover:bg-bg-surface-hover transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-text-primary mb-2">Compare Players</h2>
                    <p className="text-text-secondary">Select a second player to enter "Ghost Mode" comparison.</p>
                </div>

                <div className="flex items-center justify-center gap-8 mb-8">
                    {/* Player A (Current) */}
                    <div className="flex flex-col items-center opacity-50">
                        <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-slate-600 mb-2 overflow-hidden">
                            <img src="https://cdn.nba.com/headshots/nba/latest/1040x760/1628369.png" alt="Current" className="w-full h-full object-cover object-top pt-1" />
                        </div>
                        <span className="text-sm font-medium text-text-muted">Jayson Tatum</span>
                    </div>

                    <div className="text-text-muted">
                        <ArrowRight className="w-6 h-6" />
                    </div>

                    {/* Player B (Target) */}
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-brand-primary border-dashed mb-2 flex items-center justify-center">
                            <Search className="w-6 h-6 text-brand-primary" />
                        </div>
                        <span className="text-sm font-medium text-brand-primary">Select Player</span>
                    </div>
                </div>

                <div className="max-w-md mx-auto">
                    <OmniSearch />
                </div>

                <div className="mt-8 text-center">
                    <p className="text-xs text-text-muted">
                        Tip: You can also compare with historical seasons (e.g., "LeBron 2013").
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ComparisonOverlay;
