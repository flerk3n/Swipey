package com.harsh.swipey.util

import com.harsh.swipey.data.SavedIdeasStore
import com.harsh.swipey.data.model.IdeaModel
import com.harsh.swipey.data.repository.IdeaRepository
import com.harsh.swipey.data.repository.SaveStats
import kotlinx.coroutines.flow.StateFlow

/**
 * In-memory [IdeaRepository] for ViewModel tests. Delegates the saved cache to
 * [SavedIdeasStore] so existing assertions on the store keep working, and serves a
 * configurable deck. Set [failDeck] to simulate a network error.
 */
class FakeIdeaRepository(
    private val deck: List<IdeaModel> = emptyList(),
) : IdeaRepository {

    var failDeck: Boolean = false
    var failEcho: Boolean = false
    var failGenerate: Boolean = false
    var generated: List<IdeaModel> = emptyList()
    var stats: SaveStats = SaveStats()

    /** Niche and topics of the last [generate] call. */
    var lastGenerate: Pair<String, Set<String>>? = null

    override val saved: StateFlow<List<IdeaModel>> = SavedIdeasStore.saved

    override suspend fun fetchDeck(limit: Int, niche: String?): List<IdeaModel> {
        if (failDeck) throw RuntimeException("network down")
        return deck
    }

    override suspend fun refreshSaved() {
        // no-op: tests drive the store directly
    }

    override suspend fun like(idea: IdeaModel) {
        SavedIdeasStore.add(idea)
    }

    override suspend fun save(idea: IdeaModel) {
        SavedIdeasStore.add(idea)
    }

    override suspend fun dismiss(idea: IdeaModel) {
        // no-op
    }

    override suspend fun unsave(id: String) {
        SavedIdeasStore.remove(id)
    }

    override suspend fun updateTags(ideaId: String, tags: List<String>) {
        SavedIdeasStore.updateTags(ideaId, tags)
    }

    override suspend fun expandEcho(ideaId: String): String =
        if (failEcho) throw RuntimeException("network down")
        else deck.firstOrNull { it.id == ideaId }?.description.orEmpty()

    override suspend fun generate(
        niche: String,
        topics: Set<String>,
        count: Int,
    ): List<IdeaModel> {
        lastGenerate = niche to topics
        if (failGenerate) throw RuntimeException("503")
        return generated
    }

    override suspend fun fetchStats(): SaveStats = stats
}
