from app.services import gemini

API = "/api/v1"
ALICE = {"X-User-Id": "alice"}
BOB = {"X-User-Id": "bob"}


def deck(client, headers=ALICE, **params):
    response = client.get(f"{API}/ideas/deck", headers=headers, params=params)
    assert response.status_code == 200
    return response.json()


def swipe(client, idea_id, action, headers=ALICE):
    return client.post(
        f"{API}/ideas/{idea_id}/swipe", headers=headers, json={"action": action}
    )


def test_every_swipe_removes_the_card_from_the_deck(client):
    for action in ("approve", "reject", "save"):
        top = deck(client)[0]
        assert swipe(client, top["id"], action).status_code == 200
        assert top["id"] not in [i["id"] for i in deck(client, limit=100)]


def test_approve_and_save_keep_the_idea_but_reject_does_not(client):
    kept, saved, rejected = deck(client)[:3]
    swipe(client, kept["id"], "approve")
    swipe(client, saved["id"], "save")
    swipe(client, rejected["id"], "reject")
    ids = {i["id"] for i in client.get(f"{API}/ideas/saved", headers=ALICE).json()}
    assert ids == {kept["id"], saved["id"]}


def test_each_user_gets_their_own_starter_deck(client):
    alice, bob = deck(client, ALICE, limit=100), deck(client, BOB, limit=100)
    assert len(alice) == len(bob) == 30
    assert not {i["id"] for i in alice} & {i["id"] for i in bob}


def test_starter_deck_is_not_reseeded_once_swiped_through(client):
    for idea in deck(client, limit=100):
        swipe(client, idea["id"], "reject")
    assert deck(client) == []


def test_users_cannot_touch_each_others_ideas(client):
    idea_id = deck(client, ALICE)[0]["id"]
    base = f"{API}/ideas/{idea_id}"
    assert swipe(client, idea_id, "approve", BOB).status_code == 404
    assert client.patch(f"{base}/tags", headers=BOB, json={"tags": []}).status_code == 404
    assert client.post(f"{base}/echo", headers=BOB).status_code == 404
    assert client.delete(f"{base}/saved", headers=BOB).status_code == 404


def fake_idea(title, tokens):
    return {
        "title": title, "description": "", "full_text": "", "content_type": "guide",
        "tags": ["#New"], "summary_tokens": tokens,
    }


def test_generate_passes_topics_and_rejections_to_the_prompt(client, monkeypatch):
    prompts = []

    class Model:
        def generate_content(self, prompt):
            prompts.append(prompt)
            return type("R", (), {"text": "[]"})()

    rejected = deck(client, niche="gaming")[0]
    swipe(client, rejected["id"], "reject")
    monkeypatch.setattr(gemini, "_get_model", lambda: Model())
    response = client.post(
        f"{API}/generate", headers=ALICE,
        json={"niche": "food", "count": 3, "topics": ["Kitchen hacks", "Food science"]},
    )
    assert response.status_code == 200
    assert "Kitchen hacks, Food science" in prompts[0]
    assert "Food & Cooking" in prompts[0]
    assert "AVOID" in prompts[0]
    assert rejected["tags"][0].lstrip("#").lower() in prompts[0]


def test_generate_stores_unique_ideas_and_drops_near_duplicates(client, monkeypatch):
    batch = [fake_idea("One", "a,b,c,d,e"), fake_idea("One again", "a,b,c,d,f"),
             fake_idea("Two", "v,w,x,y,z")]
    monkeypatch.setattr("app.routers.ideas.generate_ideas", lambda *a, **k: batch)
    body = client.post(
        f"{API}/generate", headers=ALICE, json={"niche": "travel", "count": 3}
    ).json()
    assert (body["generated"], body["deduped"]) == (2, 1)
    assert [i["title"] for i in deck(client, niche="travel")] == ["One", "Two"]


def test_generate_rejects_unknown_niche_and_reports_missing_key(client):
    for niche, status in (("nonsense", 422), ("gaming", 503)):
        response = client.post(f"{API}/generate", headers=ALICE, json={"niche": niche})
        assert response.status_code == status
