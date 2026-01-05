import React from 'react';
import { Play, GitCompare, Star, Activity } from 'lucide-react';

const PlayerHero = ({ player }) => {
    // Default mock data if no player provided
    const data = player || {
        name: 'Jayson Tatum',
        team: 'Boston Celtics',
        teamColor: '#007A33', // Celtics Green
        number: '0',
        position: 'Forward',
        height: '6\'8"',
        weight: '210 lbs',
        wingspan: '6\'11"',
        status: 'active', // active, injured
        avatarUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1628369.png',
    };

    return (
        <div className="relative w-full bg-bg-surface border-b border-slate-800 p-6 sm:p-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

                {/* Left Section: Avatar & Info */}
                <div className="flex items-center gap-6">
                    {/* Avatar Container */}
                    <div className="relative">
                        <div
                            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 bg-bg-base"
                            style={{ borderColor: data.teamColor }}
                        >
                            <img
                                src={data.avatarUrl}
                                alt={data.name}
                                className="w-full h-full object-cover object-top transform scale-110 pt-2"
                            />
                        </div>
                        {/* Status Indicator */}
                        <div className="absolute bottom-1 right-1 p-1 bg-bg-surface rounded-full">
                            <div
                                className={`w-4 h-4 rounded-full border-2 border-bg-surface ${data.status === 'active' ? 'bg-data-good' : 'bg-data-bad'
                                    }`}
                                title={data.status === 'active' ? 'Active' : 'Injured'}
                            />
                        </div>
                    </div>

                    {/* Info Block */}
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
                            {data.name}
                        </h1>
                        <div className="flex items-center gap-2 mt-1 text-lg text-text-secondary font-medium">
                            <span>{data.position}</span>
                            <span className="text-slate-600">•</span>
                            <span className="text-text-primary">{data.team}</span>
                            <span className="text-slate-600">•</span>
                            <span className="font-mono text-text-muted">#{data.number}</span>
                        </div>
                        <div className="flex items-center gap-4 mt-3 text-xs sm:text-sm text-text-muted font-mono uppercase tracking-wide">
                            <div className="flex items-center gap-1.5">
                                <span className="text-slate-500">HT</span>
                                <span className="text-text-secondary">{data.height}</span>
                            </div>
                            <div className="w-px h-3 bg-slate-700" />
                            <div className="flex items-center gap-1.5">
                                <span className="text-slate-500">WT</span>
                                <span className="text-text-secondary">{data.weight}</span>
                            </div>
                            <div className="w-px h-3 bg-slate-700" />
                            <div className="flex items-center gap-1.5">
                                <span className="text-slate-500">WING</span>
                                <span className="text-text-secondary">{data.wingspan}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section: Actions */}
                <div className="flex items-center gap-3 w-full md:w-auto mt-2 md:mt-0">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-primary hover:bg-blue-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-900/20">
                        <Play className="w-4 h-4 fill-current" />
                        Watch Film
                    </button>

                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-bg-surface-hover hover:bg-slate-700 text-text-primary border border-slate-600 rounded-lg font-medium transition-colors">
                        <GitCompare className="w-4 h-4" />
                        Compare
                    </button>

                    <button className="flex-none p-2.5 text-text-muted hover:text-brand-accent hover:bg-bg-surface-hover border border-transparent hover:border-slate-700 rounded-lg transition-all">
                        <Star className="w-5 h-5" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default PlayerHero;
