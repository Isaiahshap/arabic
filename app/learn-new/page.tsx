"use client";

import { useState, useEffect } from "react";
import { newWords, NewWord } from "@/data/new-words";
import { phrases, Phrase } from "@/data/phrases";
import Link from "next/link";

type LearningItem = NewWord | Phrase;
type ItemType = "word" | "phrase";

export default function LearnNew() {
  const [allItems, setAllItems] = useState<LearningItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [learnedItems, setLearnedItems] = useState<LearningItem[]>([]);
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Map<number, string>>(
    new Map()
  );
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<string | null>(
    null
  );
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [itemType, setItemType] = useState<ItemType>("word");

  useEffect(() => {
    loadItems("word");
  }, []);

  const loadItems = (type: ItemType) => {
    setItemType(type);
    const items: LearningItem[] =
      type === "word"
        ? [...newWords].sort(() => Math.random() - 0.5)
        : [...phrases].sort(() => Math.random() - 0.5);
    setAllItems(items);
    setCurrentIndex(0);
    setLearnedItems([]);
    setIsQuizMode(false);
    setQuizAnswers(new Map());
    setSelectedQuizAnswer(null);
    setShowQuizResult(false);
    setQuizScore(0);
  };

  const handleNext = () => {
    if (currentIndex < allItems.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleLearned = () => {
    const currentItem = allItems[currentIndex];
    if (!learnedItems.find((item) => item.id === currentItem.id)) {
      const newLearned = [...learnedItems, currentItem];
      setLearnedItems(newLearned);

      if (newLearned.length >= 10 && !isQuizMode) {
        startQuiz(newLearned);
      } else if (currentIndex < allItems.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    } else if (currentIndex < allItems.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const startQuiz = (itemsToQuiz: LearningItem[]) => {
    setIsQuizMode(true);
    setCurrentIndex(0);
    setAllItems(itemsToQuiz);
    setSelectedQuizAnswer(null);
    setShowQuizResult(false);
  };

  const handleQuizAnswer = (answerId: string) => {
    if (showQuizResult) return;
    setSelectedQuizAnswer(answerId);
    const newAnswers = new Map(quizAnswers);
    newAnswers.set(currentIndex, answerId);
    setQuizAnswers(newAnswers);
  };

  const handleCheckQuiz = () => {
    setShowQuizResult(true);
  };

  const handleNextQuiz = () => {
    if (currentIndex < allItems.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedQuizAnswer(quizAnswers.get(currentIndex + 1) || null);
      setShowQuizResult(false);
    } else {
      calculateQuizScore();
    }
  };

  const calculateQuizScore = () => {
    let correct = 0;
    quizAnswers.forEach((answerId, questionIndex) => {
      if (allItems[questionIndex]?.id === answerId) {
        correct++;
      }
    });
    setQuizScore(correct);
  };

  const handleContinueLearning = () => {
    const remainingItems = allItems.filter(
      (item) => !learnedItems.find((li) => li.id === item.id)
    );
    if (remainingItems.length > 0) {
      setAllItems(remainingItems);
      setCurrentIndex(0);
      setLearnedItems([]);
      setIsQuizMode(false);
      setQuizAnswers(new Map());
      setSelectedQuizAnswer(null);
      setShowQuizResult(false);
      setQuizScore(0);
    } else {
      loadItems(itemType === "word" ? "phrase" : "word");
    }
  };

  const currentItem = allItems[currentIndex];
  const isCorrect = selectedQuizAnswer === currentItem?.id;

  if (!currentItem) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-stone-600 mb-4">All done! Masha'Allah!</p>
          <button
            onClick={() => loadItems(itemType)}
            className="px-8 py-3 border border-stone-300 bg-white hover:border-stone-400"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  if (isQuizMode && quizScore > 0 && currentIndex === allItems.length - 1) {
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
            <h1 className="text-3xl font-light mb-4">Quiz Complete!</h1>
            <p className="text-2xl text-stone-800 mb-2">
              Score: {quizScore} / {allItems.length}
            </p>
            {quizScore === allItems.length && (
              <p className="text-stone-600 text-lg mb-4">
                Masha'Allah! Allah hu akbar! Perfect score!
              </p>
            )}
            {quizScore >= allItems.length * 0.7 && quizScore < allItems.length && (
              <p className="text-stone-600 mb-4">Masha'Allah! Great job!</p>
            )}
          </div>

          <div className="mb-8">
            <button
              onClick={handleContinueLearning}
              className="w-full px-8 py-4 border border-stone-300 bg-white hover:border-stone-400 text-lg"
            >
              Continue Learning More {itemType === "word" ? "Words" : "Phrases"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isQuizMode) {
    const allOptions = allItems
      .filter((item) => item.id !== currentItem.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [currentItem, ...allOptions].sort(
      () => Math.random() - 0.5
    );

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
            <h1 className="text-3xl font-light mb-2">Quiz Time!</h1>
            <p className="text-stone-600 mb-4">
              Question {currentIndex + 1} of {allItems.length}
            </p>
            <p className="text-stone-500 text-sm">
              Test what you learned - Masha'Allah!
            </p>
          </div>

          <div className="mb-8">
            <div className="bg-white border-2 border-stone-300 p-8 mb-6">
              <p className="text-stone-600 mb-4 text-sm uppercase">
                What does this mean?
              </p>
              <div className="text-4xl text-center mb-4" dir="rtl">
                {currentItem.arabic}
              </div>
              <div className="text-2xl text-center text-stone-700">
                {currentItem.transliteration}
              </div>
            </div>

            <div className="space-y-3">
              {options.map((option) => {
                const isSelected = selectedQuizAnswer === option.id;
                const isCorrectOption = option.id === currentItem.id;
                const showFeedback = showQuizResult;

                return (
                  <button
                    key={option.id}
                    onClick={() => handleQuizAnswer(option.id)}
                    disabled={showQuizResult}
                    className={`w-full p-4 text-left border-2 ${
                      showFeedback
                        ? isCorrectOption
                          ? "border-green-500 bg-green-50"
                          : isSelected
                          ? "border-red-400 bg-red-50"
                          : "border-stone-200 bg-stone-50"
                        : isSelected
                        ? "border-stone-600 bg-stone-100"
                        : "border-stone-300 bg-white hover:border-stone-400"
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div className="text-stone-800 text-lg">
                      {option.english}
                    </div>
                    {showFeedback && isCorrectOption && (
                      <div className="text-green-600 text-sm mt-2">✓ Correct</div>
                    )}
                    {showFeedback && isSelected && !isCorrectOption && (
                      <div className="text-red-600 text-sm mt-2">✗ Incorrect</div>
                    )}
                  </button>
                );
              })}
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

            {selectedQuizAnswer && !showQuizResult && (
              <button
                onClick={handleCheckQuiz}
                className="px-6 py-3 border border-stone-300 bg-white hover:border-stone-400"
              >
                Check Answer
              </button>
            )}

            {showQuizResult && (
              <button
                onClick={handleNextQuiz}
                className="px-6 py-3 border border-stone-300 bg-white hover:border-stone-400"
              >
                {currentIndex < allItems.length - 1 ? "Next" : "See Results"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-6 flex justify-between items-center">
          <Link
            href="/"
            className="text-stone-600 hover:text-stone-800 underline"
          >
            ← Back to Home
          </Link>
          <div className="flex gap-2">
            <button
              onClick={() => loadItems("word")}
              className={`px-4 py-2 border ${
                itemType === "word"
                  ? "border-stone-600 bg-stone-100"
                  : "border-stone-300 bg-white"
              } hover:border-stone-400`}
            >
              Words
            </button>
            <button
              onClick={() => loadItems("phrase")}
              className={`px-4 py-2 border ${
                itemType === "phrase"
                  ? "border-stone-600 bg-stone-100"
                  : "border-stone-300 bg-white"
              } hover:border-stone-400`}
            >
              Phrases
            </button>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-light mb-2">Learn New {itemType === "word" ? "Words" : "Phrases"}</h1>
          <p className="text-stone-600 mb-4">
            {itemType === "word" ? "Word" : "Phrase"} {currentIndex + 1} of{" "}
            {allItems.length}
          </p>
          <p className="text-stone-500 text-sm mb-2">
            Learned: {learnedItems.length} / 10 (Quiz after 10)
          </p>
          {learnedItems.length >= 10 && (
            <p className="text-stone-600 font-medium">
              Masha'Allah! Ready for quiz!
            </p>
          )}
        </div>

        <div className="mb-8">
          <div className="bg-white border-2 border-stone-300 p-8 mb-6">
            <div className="text-center mb-6">
              <div className="text-5xl mb-4 text-stone-800" dir="rtl">
                {currentItem.arabic}
              </div>
              <div className="text-3xl text-stone-700 mb-2">
                {currentItem.transliteration}
              </div>
              <div className="text-2xl text-stone-800">
                {currentItem.english}
              </div>
            </div>

            <div className="border-t border-stone-200 pt-6 mt-6">
              <h3 className="text-lg font-light mb-3 text-stone-700">
                Example Sentence:
              </h3>
              <div className="bg-stone-50 p-4 mb-3">
                <div className="text-stone-800 mb-2" dir="rtl">
                  {currentItem.exampleSentence}
                </div>
                <div className="text-stone-600 text-sm">
                  {currentItem.exampleTranslation}
                </div>
              </div>
            </div>

            {itemType === "word" && "conjugations" in currentItem && currentItem.conjugations && currentItem.conjugations.length > 0 && (
              <div className="border-t border-stone-200 pt-6 mt-6">
                <h3 className="text-lg font-light mb-4 text-stone-700">
                  Conjugations:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {["past", "present", "future"].map((tense) => (
                    <div key={tense} className="bg-stone-50 p-4">
                      <h4 className="text-sm font-medium text-stone-700 mb-3 capitalize border-b border-stone-200 pb-2">
                        {tense}
                      </h4>
                      <div className="space-y-2 text-sm">
                        {currentItem.conjugations.map((conj, idx) => {
                          const tenseForm = tense === "past" ? conj.past : tense === "present" ? conj.present : conj.future;
                          return (
                            <div key={idx} className="flex justify-between items-center border-b border-stone-200 pb-1">
                              <span className="text-stone-600 text-xs">{conj.pronounEnglish}</span>
                              <div className="text-right">
                                <span className="text-stone-800" dir="rtl">{tenseForm.arabic}</span>
                                <span className="text-stone-500 text-xs ml-2">{tenseForm.transliteration}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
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
            onClick={handleLearned}
            className="px-8 py-3 border border-stone-300 bg-white hover:border-stone-400"
          >
            {learnedItems.find((item) => item.id === currentItem.id)
              ? "Next"
              : "I Learned This"}
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === allItems.length - 1}
            className="px-6 py-3 border border-stone-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

