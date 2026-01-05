import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const SmartStatCard = ({
    label = "True Shooting %",
    value = "62.4%",
    percentile = 94,
    trend = 2.1,
    data = [60, 62, 58, 63, 65, 61, 64, 66, 62, 65], // Last 10 games
}) => {

    const isPositive = trend > 0;
    const isNeutral = trend === 0;

    // Prepare data for Recharts
    const chartData = data.map((val, i) => ({ i, val }));

    return (
        <div className="relative bg-bg-surface border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors group">

            {/* Header */}
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-medium text-text-secondary">{label}</h3>
                <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border ${percentile >= 80 ? 'bg-emerald-900/30 text-emerald-400 border-emerald-900/50' :
                    percentile <= 20 ? 'bg-red-900/30 text-red-400 border-red-900/50' :
                        'bg-slate-800 text-slate-400 border-slate-700'
                    }`}>
                    {percentile}th %ile
                </div>
            </div>

            {/* Main Value */}
            <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-mono font-bold text-text-primary tracking-tighter">
                    {value}
                </span>
            </div>

            {/* Footer: Trend & Sparkline */}
            <div className="flex items-end justify-between h-10">

                {/* Trend Indicator */}
                <div className="flex items-center gap-1.5 mb-1">
                    <div className={`flex items-center justify-center w-5 h-5 rounded-full ${isPositive ? 'bg-emerald-900/30 text-emerald-400' :
                        isNeutral ? 'bg-slate-800 text-slate-400' :
                            'bg-red-900/30 text-red-400'
                        }`}>
                        {isPositive ? <ArrowUpRight className="w-3 h-3" /> :
                            isNeutral ? <Minus className="w-3 h-3" /> :
                                <ArrowDownRight className="w-3 h-3" />}
                    </div>
                    <span className={`text-xs font-bold font-mono ${isPositive ? 'text-data-good' :
                        isNeutral ? 'text-text-muted' :
                            'text-data-bad'
                        }`}>
                        {isPositive ? '+' : ''}{trend}%
                    </span>
                    <span className="text-[10px] text-text-muted uppercase">vs Last 10</span>
                </div>

                {/* Sparkline */}
                <div className="w-24 h-10 opacity-50 group-hover:opacity-100 transition-opacity">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <Line
                                type="monotone"
                                dataKey="val"
                                stroke={isPositive ? '#4ADE80' : '#F87171'}
                                strokeWidth={2}
                                dot={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default SmartStatCard;
