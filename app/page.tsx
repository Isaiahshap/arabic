import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-light mb-4 text-stone-800">
            Lebanese Arabic Vocabulary
          </h1>
          <p className="text-stone-600 text-lg mb-2">Masha'Allah, Yeshaya!</p>
          <p className="text-stone-500">Allah hu akbar - let's learn together</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/flashcards"
            className="block p-8 border border-stone-300 bg-white hover:border-stone-400 transition-colors"
          >
            <h2 className="text-2xl font-light mb-3">Flashcards</h2>
            <p className="text-stone-600">
              Study one card at a time with Arabic, transliteration, and English
            </p>
          </Link>

          <Link
            href="/game/match-arabic"
            className="block p-8 border border-stone-300 bg-white hover:border-stone-400 transition-colors"
          >
            <h2 className="text-2xl font-light mb-3">Game 1: Match Arabic</h2>
            <p className="text-stone-600">
              Match English words with their Arabic translations
            </p>
          </Link>

          <Link
            href="/game/match-transliteration"
            className="block p-8 border border-stone-300 bg-white hover:border-stone-400 transition-colors"
          >
            <h2 className="text-2xl font-light mb-3">
              Game 2: Match Transliteration
            </h2>
            <p className="text-stone-600">
              Match English words with their transliterations
            </p>
          </Link>

          <Link
            href="/game/group-three"
            className="block p-8 border border-stone-300 bg-white hover:border-stone-400 transition-colors"
          >
            <h2 className="text-2xl font-light mb-3">Game 3: Group Three</h2>
            <p className="text-stone-600">
              Create groups of three: English, transliteration, and Arabic
            </p>
          </Link>

          <Link
            href="/game/category"
            className="block p-8 border border-stone-300 bg-white hover:border-stone-400 transition-colors"
          >
            <h2 className="text-2xl font-light mb-3">Game 4: Quiz Challenge</h2>
            <p className="text-stone-600">
              Test your knowledge with multiple choice questions
            </p>
          </Link>

          <Link
            href="/learn-new"
            className="block p-8 border border-stone-300 bg-white hover:border-stone-400 transition-colors"
          >
            <h2 className="text-2xl font-light mb-3">Learn New Words & Phrases</h2>
            <p className="text-stone-600">
              Learn important verbs and phrases with examples, then quiz yourself after 10
            </p>
          </Link>

          <Link
            href="/game/conjugate"
            className="block p-8 border border-stone-300 bg-white hover:border-stone-400 transition-colors"
          >
            <h2 className="text-2xl font-light mb-3">Conjugation Match</h2>
            <p className="text-stone-600">
              Match pronouns (I, you, he, she, etc.) with their verb conjugations
            </p>
          </Link>

          <Link
            href="/game/match-conjugation"
            className="block p-8 border border-stone-300 bg-white hover:border-stone-400 transition-colors"
          >
            <h2 className="text-2xl font-light mb-3">Match Conjugation</h2>
            <p className="text-stone-600">
              Match pronoun + tense (Past He, Present She, etc.) with conjugations
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}

