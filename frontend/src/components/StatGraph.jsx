import React, { useState } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

const StatGraph = ({ advancedStats, careerStats }) => {
    const [metric, setMetric] = useState('PTS');
    const [dataType, setDataType] = useState('career'); // 'career' or 'advanced'

    // Prepare data based on selection
    // Career stats usually come oldest first? Let's assume we need to sort or check.
    // nba_api career stats are usually chronological.
    // Advanced stats from our backend (YearOverYear) seemed to be descending in the test script.
    // We should reverse advanced stats for the graph if they are descending.

    const getData = () => {
        if (dataType === 'career') {
            return careerStats; // Assuming already chronological
        } else {
            // Create a copy and reverse to make it chronological
            return [...advancedStats].reverse();
        }
    };

    const data = getData();

    const metrics = {
        career: [
            { key: 'PTS', label: 'Points' },
            { key: 'AST', label: 'Assists' },
            { key: 'REB', label: 'Rebounds' },
            { key: 'FG_PCT', label: 'FG%' },
            { key: 'FG3_PCT', label: '3P%' },
        ],
        advanced: [
            { key: 'OFF_RATING', label: 'Offensive Rating' },
            { key: 'DEF_RATING', label: 'Defensive Rating' },
            { key: 'NET_RATING', label: 'Net Rating' },
            { key: 'TS_PCT', label: 'True Shooting %' },
            { key: 'PIE', label: 'PIE' },
        ]
    };

    return (
        <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4 md:mb-0">Performance Trends</h3>

                <div className="flex gap-4">
                    <select
                        value={dataType}
                        onChange={(e) => {
                            setDataType(e.target.value);
                            setMetric(metrics[e.target.value][0].key);
                        }}
                        className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-nba-blue/50"
                    >
                        <option value="career">Traditional</option>
                        <option value="advanced">Advanced</option>
                    </select>

                    <select
                        value={metric}
                        onChange={(e) => setMetric(e.target.value)}
                        className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-nba-blue/50"
                    >
                        {metrics[dataType].map(m => (
                            <option key={m.key} value={m.key}>{m.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={data}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis
                            dataKey={dataType === 'career' ? 'SEASON_ID' : 'GROUP_VALUE'}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            tickLine={false}
                            axisLine={{ stroke: '#cbd5e1' }}
                        />
                        <YAxis
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            tickLine={false}
                            axisLine={{ stroke: '#cbd5e1' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#fff',
                                border: 'none',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                            }}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey={metric}
                            stroke="#1d428a"
                            strokeWidth={3}
                            dot={{ fill: '#1d428a', strokeWidth: 2 }}
                            activeDot={{ r: 8 }}
                            animationDuration={1500}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default StatGraph;
