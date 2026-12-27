"""Turns save timestamps into the numbers shown on the dashboard."""
from datetime import datetime, timedelta, timezone
from typing import Dict, List


def summarise(
    saved_at: List[str], now: datetime, utc_offset_minutes: int = 0
) -> Dict[str, int]:
    """Count saves today and this week (from Monday), and consecutive days with a save.

    Days follow the user's clock. A streak still counts while today has no save yet, so it
    does not drop to zero at midnight.
    """
    user_tz = timezone(timedelta(minutes=utc_offset_minutes))
    today = now.astimezone(user_tz).date()
    monday = today - timedelta(days=today.weekday())
    days = [datetime.fromisoformat(ts).astimezone(user_tz).date() for ts in saved_at]
    active = set(days)

    cursor = today if today in active else today - timedelta(days=1)
    streak = 0
    while cursor in active:
        streak += 1
        cursor -= timedelta(days=1)

    return {
        "saved_today": days.count(today),
        "saved_this_week": sum(day >= monday for day in days),
        "streak_days": streak,
    }
