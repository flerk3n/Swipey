package com.harsh.swipey.ui.screens.dashboard

import android.app.Application
import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider.AndroidViewModelFactory.Companion.APPLICATION_KEY
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import com.harsh.swipey.data.OnboardingPrefs
import com.harsh.swipey.data.SavedIdeasStore
import com.harsh.swipey.data.ServiceLocator
import com.harsh.swipey.data.model.Goal
import com.harsh.swipey.data.model.IdeaModel
import com.harsh.swipey.data.model.OnboardingData
import com.harsh.swipey.data.repository.IdeaRepository
import com.harsh.swipey.data.repository.SaveStats
import java.util.Calendar
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

/** Maps an onboarding niche id to a display persona name. Shared by Dashboard + Profile. */
fun nicheDisplayName(nicheId: String?): String = when (nicheId) {
    "tech", "tech_reviews" -> "Techie"
    "gaming" -> "Gamer"
    "fashion" -> "Fashionista"
    "finance" -> "Investor"
    "fitness" -> "Athlete"
    "food" -> "Foodie"
    "travel" -> "Explorer"
    "beauty" -> "Glam"
    "music" -> "Artist"
    "sports" -> "Sportsman"
    else -> "Creator"
}

/**
 * Dashboard state: saved ideas from the shared cache, plus progress toward the goal picked in
 * onboarding. Greeting is time-of-day based.
 */
data class DashboardUiState(
    val greeting: String = "Good day,",
    val userName: String = "Editor",
    val savedIdeas: List<IdeaModel> = emptyList(),
    val goal: Goal = OnboardingData.goalById(null),
    val stats: SaveStats = SaveStats(),
) {
    /** Ideas saved so far in the goal's period (today, or this week). */
    val savedInPeriod: Int get() = if (goal.weekly) stats.savedThisWeek else stats.savedToday
    val progress: Float
        get() = savedInPeriod.coerceAtMost(goal.target).toFloat() / goal.target
}

/** Reads saved ideas (kept in sync by the repository) and exposes derived dashboard state. */
class DashboardViewModel(
    private val repository: IdeaRepository,
    app: Application? = null,
) : ViewModel() {

    private val prefs: OnboardingPrefs? = app?.let { OnboardingPrefs(it) }

    private val stats = MutableStateFlow(SaveStats())

    init {
        refresh()
    }

    val uiState: StateFlow<DashboardUiState> = combine(repository.saved, stats, ::toState)
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = toState(repository.saved.value, stats.value),
        )

    /** Called each time the dashboard is shown, so new saves count straight away. */
    fun refresh() {
        viewModelScope.launch {
            runCatching { repository.refreshSaved() }
            runCatching { repository.fetchStats() }.onSuccess { stats.value = it }
        }
    }

    private fun toState(saved: List<IdeaModel>, stats: SaveStats) = DashboardUiState(
        greeting = greetingForHour(currentHour()),
        userName = nicheDisplayName(prefs?.nicheId),
        savedIdeas = saved,
        goal = OnboardingData.goalById(prefs?.goalId),
        stats = stats,
    )

    private fun currentHour(): Int =
        Calendar.getInstance().get(Calendar.HOUR_OF_DAY)

    private fun greetingForHour(hour: Int): String = when (hour) {
        in 5..11 -> "Good morning,"
        in 12..16 -> "Good afternoon,"
        in 17..21 -> "Good evening,"
        else -> "Still up,"
    }

    companion object {
        val Factory = viewModelFactory {
            initializer {
                val app = this[androidx.lifecycle.ViewModelProvider.AndroidViewModelFactory.APPLICATION_KEY]!!
                DashboardViewModel(ServiceLocator.ideaRepository, app)
            }
        }
    }
}
