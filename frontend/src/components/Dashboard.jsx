function Dashboard({ trends }) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full">
            <h3 className="text-xl font-bold text-nba-navy mb-6 flex items-center">
                <span className="w-2 h-8 bg-nba-blue mr-3 rounded-full"></span>
                PERFORMANCE ANALYSIS
            </h3>

            <div className="space-y-6">
                {/* Averages Section */}
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Career Averages</h4>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center p-2 hover:bg-white rounded transition-colors">
                            <span className="text-slate-600 font-medium">Points</span>
                            <span className="text-nba-navy font-black font-mono text-lg">{trends.career_avg_pts}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                            <div className="bg-nba-blue h-full" style={{ width: `${(trends.career_avg_pts / 30) * 100}%` }}></div>
                        </div>

                        <div className="flex justify-between items-center p-2 hover:bg-white rounded transition-colors">
                            <span className="text-slate-600 font-medium">Assists</span>
                            <span className="text-nba-navy font-black font-mono text-lg">{trends.career_avg_ast}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                            <div className="bg-nba-red h-full" style={{ width: `${(trends.career_avg_ast / 12) * 100}%` }}></div>
                        </div>

                        <div className="flex justify-between items-center p-2 hover:bg-white rounded transition-colors">
                            <span className="text-slate-600 font-medium">Rebounds</span>
                            <span className="text-nba-navy font-black font-mono text-lg">{trends.career_avg_reb}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                            <div className="bg-nba-navy h-full" style={{ width: `${(trends.career_avg_reb / 15) * 100}%` }}></div>
                        </div>
                    </div>
                </div>

                {/* Trend Indicator */}
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Recent Trend (Last 3 Seasons)</h4>
                    <div className="flex items-center justify-center py-4">
                        <div className={`flex items-center space-x-3 px-6 py-3 rounded-lg border-2 ${trends.recent_trend === 'improving'
                                ? 'bg-green-50 border-green-500 text-green-700'
                                : 'bg-red-50 border-red-500 text-red-700'
                            }`}>
                            <span className="text-2xl">{trends.recent_trend === 'improving' ? '📈' : '📉'}</span>
                            <div>
                                <span className="text-lg font-black uppercase block">{trends.recent_trend}</span>
                                <span className="text-xs font-semibold opacity-75">vs Career Average</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
