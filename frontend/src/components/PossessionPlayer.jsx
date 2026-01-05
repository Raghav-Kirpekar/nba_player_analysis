import React from 'react';
import { X, Play, Pause, SkipBack, SkipForward } from 'lucide-react';

const PossessionPlayer = ({ isOpen, onClose, playId }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
            <div className="w-full max-w-6xl h-[80vh] flex flex-col md:flex-row bg-bg-base border border-slate-800 rounded-xl overflow-hidden shadow-2xl relative">

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-white/20 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Video Section (Left/Top) */}
                <div className="flex-1 bg-black relative flex items-center justify-center group">
                    {/* Mock Video Player */}
                    <div className="w-full aspect-video bg-slate-900 flex items-center justify-center">
                        <span className="text-text-muted">Video Player Placeholder (ID: {playId})</span>
                        {/* In real app, <video src="..." /> */}
                    </div>

                    {/* Custom Controls Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-4">
                                <button className="text-white hover:text-brand-primary"><SkipBack className="w-5 h-5" /></button>
                                <button className="text-white hover:text-brand-primary"><Play className="w-6 h-6 fill-current" /></button>
                                <button className="text-white hover:text-brand-primary"><SkipForward className="w-5 h-5" /></button>
                            </div>
                            <div className="text-xs font-mono text-white/80">00:04 / 00:12</div>
                        </div>

                        {/* Scrub Bar with Markers */}
                        <div className="relative h-1.5 bg-white/20 rounded-full cursor-pointer">
                            <div className="absolute top-0 left-0 h-full w-[30%] bg-brand-primary rounded-full" />
                            {/* Possession Start Marker */}
                            <div className="absolute top-1/2 left-[10%] w-1 h-3 bg-green-500 -translate-y-1/2 rounded-full" title="Possession Start" />
                            {/* Shot Attempt Marker */}
                            <div className="absolute top-1/2 left-[28%] w-1 h-3 bg-yellow-500 -translate-y-1/2 rounded-full" title="Shot Attempt" />
                        </div>
                    </div>
                </div>

                {/* Play-by-Play Section (Right/Bottom) */}
                <div className="w-full md:w-80 bg-bg-surface border-l border-slate-800 flex flex-col">
                    <div className="p-4 border-b border-slate-800">
                        <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">Possession Details</h3>
                        <div className="text-xs text-text-secondary mt-1">Q4 • 2:14 Remaining • BOS 102 - 98 MIA</div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        <div className="relative pl-4 border-l-2 border-slate-700 pb-4">
                            <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-slate-600" />
                            <div className="text-xs text-text-muted mb-1">11:42</div>
                            <div className="text-sm text-text-secondary">Smart rebounds miss by Butler</div>
                        </div>
                        <div className="relative pl-4 border-l-2 border-brand-primary pb-4">
                            <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-brand-primary" />
                            <div className="text-xs text-brand-primary mb-1">11:38</div>
                            <div className="text-sm text-text-primary font-medium">Tatum Driving Layup (Made)</div>
                            <div className="mt-2 text-xs text-text-muted bg-bg-base p-2 rounded border border-slate-700">
                                Shot Distance: 2ft <br />
                                Defender: Adebayo (3.1ft)
                            </div>
                        </div>
                        <div className="relative pl-4 border-l-2 border-slate-700">
                            <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-slate-600" />
                            <div className="text-xs text-text-muted mb-1">11:35</div>
                            <div className="text-sm text-text-secondary">Heat Timeout</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PossessionPlayer;
