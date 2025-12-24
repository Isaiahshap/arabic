"use client";

import { useState, useEffect } from "react";
import { words, Word } from "@/data/words";
import Link from "next/link";

type Card = {
  id: string;
  wordId: string;
  type: "english" | "transliteration" | "arabic";
  content: string;
};

export default function GroupThree() {
  const [allCards, setAllCards] = useState<Card[]>([]);
  const [groups, setGroups] = useState<Map<number, string[]>>(new Map());
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [nextGroupId, setNextGroupId] = useState(1);

  useEffect(() => {
    const selectedWords = [...words]
      .sort(() => Math.random() - 0.5)
      .slice(0, 8);
    const cards: Card[] = [];
    selectedWords.forEach((word) => {
      cards.push({
        id: `${word.id}-english`,
        wordId: word.id,
        type: "english",
        content: word.english,
      });
      cards.push({
        id: `${word.id}-transliteration`,
        wordId: word.id,
        type: "transliteration",
        content: word.transliteration,
      });
      cards.push({
        id: `${word.id}-arabic`,
        wordId: word.id,
        type: "arabic",
        content: word.arabic,
      });
    });
    setAllCards(cards.sort(() => Math.random() - 0.5));
  }, []);

  const handleCardClick = (cardId: string) => {
    if (submitted) return;
    const cardInGroup = Array.from(groups.values()).some((group) =>
      group.includes(cardId)
    );
    if (cardInGroup) return;

    if (selectedCards.includes(cardId)) {
      setSelectedCards(selectedCards.filter((id) => id !== cardId));
    } else if (selectedCards.length < 3) {
      setSelectedCards([...selectedCards, cardId]);
    }
  };

  const handleCreateGroup = () => {
    if (selectedCards.length === 3) {
      const newGroups = new Map(groups);
      newGroups.set(nextGroupId, [...selectedCards]);
      setGroups(newGroups);
      setSelectedCards([]);
      setNextGroupId(nextGroupId + 1);
    }
  };

  const handleRemoveGroup = (groupId: number) => {
    const newGroups = new Map(groups);
    newGroups.delete(groupId);
    setGroups(newGroups);
  };

  const handleSubmit = () => {
    let correct = 0;
    groups.forEach((cardIds) => {
      if (cardIds.length === 3) {
        const cards = cardIds
          .map((id) => allCards.find((c) => c.id === id))
          .filter(Boolean) as Card[];
        if (cards.length === 3) {
          const wordIds = cards.map((c) => c.wordId);
          const types = cards.map((c) => c.type);
          if (
            wordIds[0] === wordIds[1] &&
            wordIds[1] === wordIds[2] &&
            new Set(types).size === 3
          ) {
            correct++;
          }
        }
      }
    });
    setScore(correct);
    setSubmitted(true);
  };

  const handleReset = () => {
    const selectedWords = [...words]
      .sort(() => Math.random() - 0.5)
      .slice(0, 8);
    const cards: Card[] = [];
    selectedWords.forEach((word) => {
      cards.push({
        id: `${word.id}-english`,
        wordId: word.id,
        type: "english",
        content: word.english,
      });
      cards.push({
        id: `${word.id}-transliteration`,
        wordId: word.id,
        type: "transliteration",
        content: word.transliteration,
      });
      cards.push({
        id: `${word.id}-arabic`,
        wordId: word.id,
        type: "arabic",
        content: word.arabic,
      });
    });
    setAllCards(cards.sort(() => Math.random() - 0.5));
    setGroups(new Map());
    setSelectedCards([]);
    setSubmitted(false);
    setScore(0);
    setNextGroupId(1);
  };

  const availableCards = allCards.filter((card) => {
    return !Array.from(groups.values()).some((group) =>
      group.includes(card.id)
    );
  });

  const getCardLabel = (type: string) => {
    switch (type) {
      case "english":
        return "English";
      case "transliteration":
        return "Transliteration";
      case "arabic":
        return "Arabic";
      default:
        return "";
    }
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
          <h1 className="text-3xl font-light mb-2">Group Three</h1>
          <p className="text-stone-600 mb-4">
            Select three cards (English, Transliteration, Arabic) that belong to
            the same word
          </p>
          {submitted && (
            <div className="mb-4">
              <p className="text-xl text-stone-800">
                Score: {score} / {groups.size}
              </p>
              {score === groups.size && groups.size > 0 && (
                <p className="text-stone-600 mt-2">
                  Masha'Allah! Allah hu akbar!
                </p>
              )}
            </div>
          )}
        </div>

        {!submitted && (
          <div className="mb-8">
            <div className="mb-4">
              <p className="text-stone-600 mb-2">
                Selected: {selectedCards.length} / 3
              </p>
              <button
                onClick={handleCreateGroup}
                disabled={selectedCards.length !== 3}
                className="px-6 py-2 border border-stone-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400"
              >
                Create Group
              </button>
            </div>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-xl font-light mb-4 border-b border-stone-300 pb-2">
            Available Cards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {availableCards.map((card) => {
              const isSelected = selectedCards.includes(card.id);
              return (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(card.id)}
                  disabled={submitted}
                  className={`p-4 text-left border-2 ${
                    isSelected
                      ? "border-stone-600 bg-stone-100"
                      : "border-stone-300 bg-white"
                  } disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400`}
                  dir={card.type === "arabic" ? "rtl" : "ltr"}
                >
                  <div className="text-xs text-stone-500 mb-2 uppercase">
                    {getCardLabel(card.type)}
                  </div>
                  <div className="text-stone-800 text-lg">{card.content}</div>
                </button>
              );
            })}
          </div>
        </div>

        {groups.size > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-light mb-4 border-b border-stone-300 pb-2">
              Groups
            </h2>
            <div className="space-y-4">
              {Array.from(groups.entries()).map(([groupId, cardIds]) => {
                const cards = cardIds
                  .map((id) => allCards.find((c) => c.id === id))
                  .filter(Boolean) as Card[];
                const wordIds = cards.map((c) => c.wordId);
                const types = cards.map((c) => c.type);
                const isCorrect =
                  cards.length === 3 &&
                  wordIds[0] === wordIds[1] &&
                  wordIds[1] === wordIds[2] &&
                  new Set(types).size === 3;
                const word = words.find((w) => w.id === wordIds[0]);

                return (
                  <div
                    key={groupId}
                    className={`p-4 border-2 ${
                      submitted
                        ? isCorrect
                          ? "border-green-500 bg-green-50"
                          : "border-red-500 bg-red-100"
                        : "border-stone-300 bg-white"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm text-stone-500">
                        Group {groupId}
                      </span>
                      {!submitted && (
                        <button
                          onClick={() => handleRemoveGroup(groupId)}
                          className="text-stone-500 hover:text-stone-700 text-sm underline"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
                      {cards.map((card, idx) => (
                        <div key={idx} className="p-2 bg-stone-50">
                          <div className="text-xs text-stone-500 mb-1 uppercase">
                            {getCardLabel(card.type)}
                          </div>
                          <div
                            className="text-sm text-stone-800"
                            dir={card.type === "arabic" ? "rtl" : "ltr"}
                          >
                            {card.content}
                          </div>
                        </div>
                      ))}
                    </div>
                    {submitted && word && (
                      <div className="mt-2 pt-2 border-t border-stone-200">
                        <div className={`text-sm font-medium ${isCorrect ? "text-green-600" : "text-red-600"}`}>
                          {isCorrect ? "✓ Correct" : "✗ Incorrect"}
                        </div>
                        {!isCorrect && (
                          <div className="text-xs text-red-600 mt-1">
                            Should be: {word.english} - {word.transliteration}{" "}
                            - {word.arabic}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="text-center">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={groups.size === 0}
              className="px-8 py-3 border border-stone-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400"
            >
              Submit
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="px-8 py-3 border border-stone-300 bg-white hover:border-stone-400"
            >
              Play Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
