package com.harsh.swipey.data

/**
 * Maps the app's onboarding niche ids to the backend's. They are the same except for "tech",
 * which the backend stores as "tech_reviews".
 */
object NicheMapping {

    /** Backend niche for an onboarding niche id, or null when none was picked. */
    fun backendNiche(onboardingNicheId: String?): String? =
        if (onboardingNicheId == "tech") "tech_reviews" else onboardingNicheId
}
