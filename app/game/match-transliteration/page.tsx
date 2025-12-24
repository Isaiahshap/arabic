"use client";

import { useState, useEffect } from "react";
import { words, Word } from "@/data/words";
import Link from "next/link";

export default function MatchTransliteration() {
  const [englishWords, setEnglishWords] = useState<Word[]>([]);
  const [transliterationWords, setTransliterationWords] = useState<Word[]>([]);
  const [selectedEnglish, setSelectedEnglish] = useState<string | null>(null);
  const [selectedTransliteration, setSelectedTransliteration] = useState<
    string | null
  >(null);
  const [matches, setMatches] = useState<Set<string>>(new Set());
  const [wrongPair, setWrongPair] = useState<{ engId: string; transId: string } | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [userMatches, setUserMatches] = useState<Map<string, string>>(
    new Map()
  );

  useEffect(() => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 8);
    setEnglishWords(selected);
    setTransliterationWords([...selected].sort(() => Math.random() - 0.5));
  }, []);

  const handleEnglishClick = (wordId: string) => {
    if (submitted || matches.has(wordId)) return;
    setWrongPair(null);
    if (selectedEnglish === wordId) {
      setSelectedEnglish(null);
    } else {
      setSelectedEnglish(wordId);
      if (selectedTransliteration) {
        checkMatch(wordId, selectedTransliteration);
      }
    }
  };

  const handleTransliterationClick = (wordId: string) => {
    if (submitted || matches.has(wordId)) return;
    setWrongPair(null);
    if (selectedTransliteration === wordId) {
      setSelectedTransliteration(null);
    } else {
      setSelectedTransliteration(wordId);
      if (selectedEnglish) {
        checkMatch(selectedEnglish, wordId);
      }
    }
  };

  const checkMatch = (engId: string, transId: string) => {
    if (engId === transId) {
      setMatches(new Set([...matches, engId]));
      setUserMatches(new Map([...userMatches, [engId, transId]]));
      setSelectedEnglish(null);
      setSelectedTransliteration(null);
    } else {
      setWrongPair({ engId, transId });
      setSelectedEnglish(null);
      setSelectedTransliteration(null);
    }
  };

  const handleSubmit = () => {
    let correct = 0;
    userMatches.forEach((transId, engId) => {
      if (engId === transId) correct++;
    });
    setScore(correct);
    setSubmitted(true);
  };

  const handleReset = () => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 8);
    setEnglishWords(selected);
    setTransliterationWords([...selected].sort(() => Math.random() - 0.5));
    setSelectedEnglish(null);
    setSelectedTransliteration(null);
    setMatches(new Set());
    setWrongPair(null);
    setSubmitted(false);
    setScore(0);
    setUserMatches(new Map());
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-6">
          <Link
            href="/"
            className="text-stone-600 hover:text-stone-800 underline"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-light mb-2">Match Transliteration</h1>
          <p className="text-stone-600 mb-4">
            Click to pair English words with their transliterations
          </p>
          {submitted && (
            <div className="mb-4">
              <p className="text-xl text-stone-800">
                Score: {score} / {englishWords.length}
              </p>
              {score === englishWords.length && (
                <p className="text-stone-600 mt-2">Masha'Allah! Allah hu akbar!</p>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-xl font-light mb-4 text-center border-b border-stone-300 pb-2">
              English
            </h2>
            <div className="space-y-3">
              {englishWords.map((word) => (
                <button
                  key={word.id}
                  onClick={() => handleEnglishClick(word.id)}
                  disabled={submitted || matches.has(word.id)}
                  className={`w-full p-4 text-left border-2 ${
                    selectedEnglish === word.id
                      ? "border-stone-600 bg-stone-100"
                      : wrongPair?.engId === word.id
                      ? "border-red-500 bg-red-100"
                      : matches.has(word.id)
                      ? "border-green-500 bg-green-50"
                      : "border-stone-300 bg-white"
                  } disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400`}
                >
                  {word.english}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-light mb-4 text-center border-b border-stone-300 pb-2">
              Transliteration
            </h2>
            <div className="space-y-3">
              {transliterationWords.map((word) => (
                <button
                  key={word.id}
                  onClick={() => handleTransliterationClick(word.id)}
                  disabled={submitted || matches.has(word.id)}
                  className={`w-full p-4 text-left border-2 ${
                    selectedTransliteration === word.id
                      ? "border-stone-600 bg-stone-100"
                      : wrongPair?.transId === word.id
                      ? "border-red-500 bg-red-100"
                      : matches.has(word.id)
                      ? "border-green-500 bg-green-50"
                      : "border-stone-300 bg-white"
                  } disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400`}
                >
                  {word.transliteration}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={matches.size !== englishWords.length}
              className="px-8 py-3 border border-stone-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400"
            >
              Submit
            </button>
          ) : (
            <div>
              <div className="mb-6 p-6 bg-white border border-stone-300">
                <h3 className="text-lg font-light mb-4">Correct Answers:</h3>
                <div className="space-y-2 text-left">
                  {englishWords.map((word) => (
                    <div
                      key={word.id}
                      className="flex justify-between items-center border-b border-stone-200 pb-2"
                    >
                      <span>{word.english}</span>
                      <span className="text-stone-600">
                        {word.transliteration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={handleReset}
                className="px-8 py-3 border border-stone-300 bg-white hover:border-stone-400"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

