import React from 'react';

const AdvancedStats = ({ stats }) => {
    if (!stats || stats.length === 0) return null;

    // Get the most recent season's stats (usually the first one in the list if sorted by year desc, 
    // but nba_api usually returns oldest first or we need to check GROUP_VALUE)
    // The test script showed 2024-25 as index 0? No, let's check the output.
    // Output showed 2025-26 at index 0, then 2024-25. So it seems to be descending.
    // We'll take the first one as "Current Season" or "Most Recent".

    const currentStats = stats[0];

    const statItems = [
        { label: 'OFFRTG', value: currentStats.OFF_RATING },
        { label: 'DEFRTG', value: currentStats.DEF_RATING },
        { label: 'NETRTG', value: currentStats.NET_RATING },
        { label: 'TS%', value: (currentStats.TS_PCT * 100).toFixed(1) + '%' },
        { label: 'eFG%', value: (currentStats.EFG_PCT * 100).toFixed(1) + '%' },
        { label: 'PIE', value: (currentStats.PIE * 100).toFixed(1) + '%' },
        { label: 'AST%', value: (currentStats.AST_PCT * 100).toFixed(1) + '%' },
        { label: 'AST/TO', value: currentStats.AST_TO },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Advanced Stats ({currentStats.GROUP_VALUE})</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statItems.map((item) => (
                    <div key={item.label} className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <p className="text-sm text-slate-500 font-medium">{item.label}</p>
                        <p className="text-2xl font-bold text-nba-blue mt-1">{item.value}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdvancedStats;
