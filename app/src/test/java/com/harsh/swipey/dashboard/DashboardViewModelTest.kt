package com.harsh.swipey.dashboard

import com.harsh.swipey.MainDispatcherRule
import com.harsh.swipey.data.SavedIdeasStore
import com.harsh.swipey.data.model.OnboardingData
import com.harsh.swipey.data.model.SeedIdeas
import com.harsh.swipey.data.repository.SaveStats
import com.harsh.swipey.ui.screens.dashboard.DashboardUiState
import com.harsh.swipey.ui.screens.dashboard.DashboardViewModel
import com.harsh.swipey.util.FakeIdeaRepository
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.test.runTest
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Rule
import org.junit.Test

@OptIn(ExperimentalCoroutinesApi::class)
class DashboardViewModelTest {

    @get:Rule
    val mainDispatcherRule = MainDispatcherRule()

    @Before
    fun setUp() = SavedIdeasStore.clear()

    @After
    fun tearDown() = SavedIdeasStore.clear()

    @Test
    fun `saved ideas and stats reach the dashboard`() = runTest {
        SavedIdeasStore.add(SeedIdeas.deck[0])
        SavedIdeasStore.add(SeedIdeas.deck[1])
        val repo = FakeIdeaRepository().apply { stats = SaveStats(1, 2, 4) }

        val vm = DashboardViewModel(repo)
        val state = vm.uiState.first { it.stats.streakDays > 0 }

        assertEquals(2, state.savedIdeas.size)
        assertEquals(4, state.stats.streakDays)
        assertTrue(state.greeting.isNotBlank())
    }

    @Test
    fun `progress follows the goal's period and is clamped`() {
        val stats = SaveStats(savedToday = 5, savedThisWeek = 2)
        val casual = DashboardUiState(goal = OnboardingData.goalById("casual"), stats = stats)
        assertEquals(2, casual.savedInPeriod)
        assertEquals(2f / 3f, casual.progress, 0.0001f)

        val pro = DashboardUiState(goal = OnboardingData.goalById("pro"), stats = stats)
        assertEquals(0.5f, pro.progress, 0.0001f)

        val consistent = DashboardUiState(stats = stats)
        assertEquals(1f, consistent.progress, 0.0001f)
    }

    @Test
    fun `empty state has zero progress`() {
        assertEquals(0f, DashboardUiState().progress, 0.0001f)
    }
}
