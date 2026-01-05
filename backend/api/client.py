from nba_api.stats.static import players
from nba_api.stats.endpoints import playercareerstats, commonplayerinfo, playerdashboardbyyearoveryear
import pandas as pd

class NBAClient:
    def __init__(self):
        pass

    def get_all_players(self):
        """Returns a list of all active NBA players."""
        return players.get_active_players()

    def get_player_stats(self, player_id: int):
        """Returns career stats for a specific player."""
        career = playercareerstats.PlayerCareerStats(player_id=player_id)
        return career.get_data_frames()[0]

    def get_player_info(self, player_id: int):
        """Returns common player info including team."""
        info = commonplayerinfo.CommonPlayerInfo(player_id=player_id)
        return info.get_data_frames()[0]

    def get_player_advanced_stats(self, player_id: int):
        """Returns advanced stats year over year."""
        # Using measure_type_detailed='Advanced' based on testing
        advanced = playerdashboardbyyearoveryear.PlayerDashboardByYearOverYear(
            player_id=player_id, 
            measure_type_detailed='Advanced'
        )
        return advanced.get_data_frames()[1]
