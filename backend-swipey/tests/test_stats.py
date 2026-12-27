from datetime import datetime, timedelta, timezone

from app.services.stats import summarise

NOW = datetime(2026, 3, 12, 15, 0, tzinfo=timezone.utc)  # a Thursday


def ago(**kwargs):
    return (NOW - timedelta(**kwargs)).isoformat()


def test_no_saves():
    assert summarise([], NOW) == {"saved_today": 0, "saved_this_week": 0, "streak_days": 0}


def test_counts_today_week_and_consecutive_days():
    stats = summarise([ago(hours=1), ago(hours=2), ago(days=1), ago(days=2), ago(days=5)], NOW)
    assert stats == {"saved_today": 2, "saved_this_week": 4, "streak_days": 3}


def test_streak_survives_until_the_day_is_over():
    assert summarise([ago(days=1), ago(days=2)], NOW)["streak_days"] == 2
    assert summarise([ago(days=2), ago(days=3)], NOW)["streak_days"] == 0


def test_days_follow_the_users_clock():
    late = datetime(2026, 3, 11, 20, 0, tzinfo=timezone.utc).isoformat()
    assert summarise([late], NOW)["saved_today"] == 0
    # 20:00 UTC on the 11th is already 01:30 on the 12th in UTC+5:30.
    assert summarise([late], NOW, utc_offset_minutes=330)["saved_today"] == 1


def test_endpoint(client):
    headers = {"X-User-Id": "alice"}
    idea = client.get("/api/v1/ideas/deck", headers=headers).json()[0]
    client.post(f"/api/v1/ideas/{idea['id']}/swipe", headers=headers, json={"action": "save"})
    assert client.get("/api/v1/stats", headers=headers).json() == {
        "saved_today": 1, "saved_this_week": 1, "streak_days": 1,
    }
