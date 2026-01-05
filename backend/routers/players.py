from fastapi import APIRouter, HTTPException
from backend.api.client import NBAClient
from backend.services.analysis import calculate_trends

router = APIRouter(
    prefix="/players",
    tags=["players"],
)

nba_client = NBAClient()

@router.get("/")
async def get_players():
    try:
        players = nba_client.get_all_players()
        return players
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{player_id}")
async def get_player_stats(player_id: int):
    try:
        stats_df = nba_client.get_player_stats(player_id)
        if stats_df.empty:
             raise HTTPException(status_code=404, detail="Player not found or no stats available")
        
        # Convert DataFrame to list of dicts for JSON response
        stats_list = stats_df.to_dict(orient="records")
        
        # Calculate trends
        trends = calculate_trends(stats_df)
        
        # Get team info
        info_df = nba_client.get_player_info(player_id)
        team_info = {}
        if not info_df.empty:
            team_info = info_df.iloc[0][['TEAM_ID', 'TEAM_NAME', 'TEAM_ABBREVIATION']].to_dict()

        # Get advanced stats
        advanced_df = nba_client.get_player_advanced_stats(player_id)
        advanced_stats = []
        if not advanced_df.empty:
            advanced_stats = advanced_df.to_dict(orient="records")

        return {
            "stats": stats_list,
            "trends": trends,
            "team": team_info,
            "advanced": advanced_stats
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
