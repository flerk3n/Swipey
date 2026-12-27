"""The creator niches Swipey can generate for.

``ideas.niche`` stores these ids. They match the onboarding ids in the Android app, except
``tech`` which is stored as ``tech_reviews`` (see NicheMapping.kt). Three niches also ship a
hand-written starter deck and trend snippets in ``seed.py``.
"""
from typing import Dict

NICHE_LABELS: Dict[str, str] = {
    "tech_reviews": "Tech & Software",
    "gaming": "Gaming",
    "fashion": "Fashion & Style",
    "finance": "Personal Finance & Money",
    "fitness": "Fitness & Wellness",
    "food": "Food & Cooking",
    "travel": "Travel",
    "beauty": "Beauty & Skincare",
    "education": "Education & Learning",
    "business": "Business & Entrepreneurship",
    "mentalhealth": "Mental Health & Self-help",
    "parenting": "Parenting & Family",
    "sports": "Sports",
    "music": "Music & Arts",
    "books": "Books & Literature",
    "relationships": "Relationships & Dating",
    "comedy": "Comedy & Entertainment",
    "sustainability": "Sustainability & Environment",
    "diy": "DIY & Home",
    "cars": "Cars & Automotive",
}
