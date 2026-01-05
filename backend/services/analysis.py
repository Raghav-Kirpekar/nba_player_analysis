import pandas as pd

def calculate_trends(data: pd.DataFrame):
    """
    Calculates key statistics and trends from player career data.
    """
    if data.empty:
        return {}

    # Calculate career averages
    career_avg_pts = data['PTS'].mean()
    career_avg_ast = data['AST'].mean()
    career_avg_reb = data['REB'].mean()

    # Identify recent trend (last 3 seasons)
    recent_data = data.tail(3)
    recent_avg_pts = recent_data['PTS'].mean()

    trend = "improving" if recent_avg_pts > career_avg_pts else "declining"

    return {
        "career_avg_pts": round(career_avg_pts, 1),
        "career_avg_ast": round(career_avg_ast, 1),
        "career_avg_reb": round(career_avg_reb, 1),
        "recent_trend": trend
    }
