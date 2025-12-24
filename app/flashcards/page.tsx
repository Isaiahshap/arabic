"use client";

import { useState, useEffect } from "react";
import { words } from "@/data/words";
import Link from "next/link";

export default function Flashcards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledWords, setShuffledWords] = useState<typeof words>([]);

  useEffect(() => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    setShuffledWords(shuffled);
  }, []);

  const currentWord = shuffledWords[currentIndex];

  const handleNext = () => {
    if (currentIndex < shuffledWords.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  if (shuffledWords.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-stone-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-6">
          <Link
            href="/"
            className="text-stone-600 hover:text-stone-800 underline"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="text-center mb-8">
          <p className="text-stone-600 mb-2">
            Card {currentIndex + 1} of {shuffledWords.length}
          </p>
          <p className="text-stone-500 text-sm">Masha'Allah, keep going!</p>
        </div>

        <div className="mb-8">
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="cursor-pointer bg-white border-2 border-stone-300 p-12 min-h-[400px] flex items-center justify-center"
          >
            {!isFlipped ? (
              <div className="text-center">
                <div className="text-5xl mb-6 text-stone-800" dir="rtl">
                  {currentWord.arabic}
                </div>
                <div className="text-2xl text-stone-600">
                  {currentWord.transliteration}
                </div>
                <p className="text-stone-500 mt-4 text-sm">Click to flip</p>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-3xl text-stone-800">
                  {currentWord.english}
                </div>
                <p className="text-stone-500 mt-4 text-sm">Click to flip</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="px-6 py-3 border border-stone-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400"
          >
            Previous
          </button>

          <button
            onClick={() => setIsFlipped(!isFlipped)}
            className="px-6 py-3 border border-stone-300 bg-white hover:border-stone-400"
          >
            Flip
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === shuffledWords.length - 1}
            className="px-6 py-3 border border-stone-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

