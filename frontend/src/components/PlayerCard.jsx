const StatBox = ({ label, value, colorClass }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">{label}</p>
    <p className={`text-4xl font-black ${colorClass}`}>{value}</p>
  </div>
);

export default function PlayerCard({ data, team }) {
  const stats = data?.stats?.[0]; // Career totals/averages usually in first row or aggregated

  if (!stats) return null;

  return (
    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-bold text-nba-navy flex items-center">
            <span className="w-2 h-8 bg-nba-red mr-3 rounded-full"></span>
            CAREER TOTALS
          </h3>
          {team && (
            <div className="flex items-center mt-2 ml-5">
              <img
                src={`https://cdn.nba.com/logos/nba/${team.TEAM_ID}/primary/L/logo.svg`}
                alt={team.TEAM_NAME}
                className="w-8 h-8 mr-2 object-contain"
                onError={(e) => { e.target.style.display = 'none' }}
              />
              <span className="text-slate-600 font-semibold">{team.TEAM_NAME}</span>
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBox label="Points" value={stats.PTS} colorClass="text-nba-blue" />
        <StatBox label="Assists" value={stats.AST} colorClass="text-nba-red" />
        <StatBox label="Rebounds" value={stats.REB} colorClass="text-nba-navy" />
        <StatBox label="Games Played" value={stats.GP} colorClass="text-slate-600" />
      </div>
    </div>
  )
}


