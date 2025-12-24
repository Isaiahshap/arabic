"use client";

import { useState, useEffect } from "react";
import { newWords, NewWord, Conjugation } from "@/data/new-words";
import Link from "next/link";

type Tense = "past" | "present" | "future";

type ConjugationOption = {
  id: string;
  pronoun: string;
  pronounEnglish: string;
  tense: Tense;
  transliteration: string;
  arabic: string;
};

export default function MatchConjugation() {
  const [selectedVerb, setSelectedVerb] = useState<NewWord | null>(null);
  const [availableVerbs, setAvailableVerbs] = useState<NewWord[]>([]);
  const [targetOptions, setTargetOptions] = useState<ConjugationOption[]>([]);
  const [conjugationOptions, setConjugationOptions] = useState<ConjugationOption[]>([]);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [selectedConjugation, setSelectedConjugation] = useState<string | null>(null);
  const [matches, setMatches] = useState<Set<string>>(new Set());
  const [wrongPair, setWrongPair] = useState<{ targetId: string; conjugationId: string } | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const verbsWithConjugations = newWords.filter(
      (w) => w.conjugations && w.conjugations.length > 0
    );
    const shuffled = [...verbsWithConjugations].sort(() => Math.random() - 0.5);
    setAvailableVerbs(shuffled);
    if (shuffled.length > 0) {
      loadVerb(shuffled[0]);
    }
  }, []);

  const loadVerb = (verb: NewWord) => {
    setSelectedVerb(verb);
    
    // Create target options (e.g., "Past - He", "Present - She", etc.)
    const targets: ConjugationOption[] = [];
    const tenses: Tense[] = ["past", "present", "future"];
    
    verb.conjugations.forEach((conj) => {
      tenses.forEach((tense) => {
        const tenseForm = tense === "past" ? conj.past : tense === "present" ? conj.present : conj.future;
        targets.push({
          id: `${verb.id}-${conj.pronoun}-${tense}`,
          pronoun: conj.pronoun,
          pronounEnglish: conj.pronounEnglish,
          tense: tense,
          transliteration: tenseForm.transliteration,
          arabic: tenseForm.arabic,
        });
      });
    });
    
    const shuffledTargets = [...targets].sort(() => Math.random() - 0.5);
    const shuffledConjugations = [...targets].sort(() => Math.random() - 0.5);
    
    setTargetOptions(shuffledTargets);
    setConjugationOptions(shuffledConjugations);
    setSelectedTarget(null);
    setSelectedConjugation(null);
    setMatches(new Set());
    setWrongPair(null);
    setSubmitted(false);
    setScore(0);
  };

  const handleTargetClick = (targetId: string) => {
    if (submitted || matches.has(targetId)) return;
    setWrongPair(null);
    if (selectedTarget === targetId) {
      setSelectedTarget(null);
    } else {
      setSelectedTarget(targetId);
      if (selectedConjugation) {
        checkMatch(targetId, selectedConjugation);
      }
    }
  };

  const handleConjugationClick = (conjugationId: string) => {
    if (submitted || matches.has(conjugationId)) return;
    setWrongPair(null);
    if (selectedConjugation === conjugationId) {
      setSelectedConjugation(null);
    } else {
      setSelectedConjugation(conjugationId);
      if (selectedTarget) {
        checkMatch(selectedTarget, conjugationId);
      }
    }
  };

  const checkMatch = (targetId: string, conjugationId: string) => {
    if (targetId === conjugationId) {
      setMatches(new Set([...matches, targetId, conjugationId]));
      setSelectedTarget(null);
      setSelectedConjugation(null);
    } else {
      setWrongPair({ targetId, conjugationId });
      setSelectedTarget(null);
      setSelectedConjugation(null);
    }
  };

  const handleSubmit = () => {
    let correct = 0;
    targetOptions.forEach((target) => {
      if (matches.has(target.id)) {
        correct++;
      }
    });
    setScore(correct);
    setSubmitted(true);
  };

  const handleNextVerb = () => {
    const currentIndex = availableVerbs.findIndex((v) => v.id === selectedVerb?.id);
    if (currentIndex < availableVerbs.length - 1) {
      loadVerb(availableVerbs[currentIndex + 1]);
    } else {
      const shuffled = [...newWords.filter((w) => w.conjugations && w.conjugations.length > 0)].sort(
        () => Math.random() - 0.5
      );
      setAvailableVerbs(shuffled);
      if (shuffled.length > 0) {
        loadVerb(shuffled[0]);
      }
    }
  };

  if (!selectedVerb || !selectedVerb.conjugations || selectedVerb.conjugations.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-stone-600">Loading verbs with conjugations...</p>
      </div>
    );
  }

  const allMatched = matches.size === targetOptions.length * 2;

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
          <h1 className="text-3xl font-light mb-2">Match Conjugations</h1>
          <p className="text-stone-600 mb-4">
            Match pronoun + tense combinations with their conjugations
          </p>
          <div className="mb-4">
            <p className="text-xl text-stone-800 mb-2">
              Verb: <span className="font-medium">{selectedVerb.english}</span>
            </p>
            <p className="text-stone-600 text-lg" dir="rtl">
              {selectedVerb.arabic} - {selectedVerb.transliteration}
            </p>
          </div>
          {submitted && (
            <div className="mb-4">
              <p className="text-xl text-stone-800">
                Score: {score} / {targetOptions.length}
              </p>
              {score === targetOptions.length && (
                <p className="text-stone-600 mt-2">
                  Masha'Allah! Allah hu akbar!
                </p>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-xl font-light mb-4 text-center border-b border-stone-300 pb-2">
              Pronoun + Tense
            </h2>
            <div className="space-y-3">
              {targetOptions.map((target) => {
                const isMatched = matches.has(target.id);
                const isSelected = selectedTarget === target.id;
                return (
                  <button
                    key={target.id}
                    onClick={() => handleTargetClick(target.id)}
                    disabled={submitted || isMatched}
                    className={`w-full p-4 text-left border-2 ${
                      isSelected
                        ? "border-stone-600 bg-stone-100"
                        : wrongPair?.targetId === target.id
                        ? "border-red-500 bg-red-100"
                        : isMatched
                        ? "border-green-500 bg-green-50"
                        : "border-stone-300 bg-white"
                    } disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400`}
                  >
                    <div className="text-stone-800 font-medium">
                      {target.pronounEnglish} - <span className="capitalize">{target.tense}</span>
                    </div>
                    <div className="text-stone-600 text-sm">{target.pronoun}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-light mb-4 text-center border-b border-stone-300 pb-2">
              Conjugations
            </h2>
            <div className="space-y-3">
              {conjugationOptions.map((conjugation) => {
                const isMatched = matches.has(conjugation.id);
                const isSelected = selectedConjugation === conjugation.id;
                const isCorrect = submitted && matches.has(conjugation.id);
                const isWrong =
                  wrongPair?.conjugationId === conjugation.id ||
                  (submitted && !matches.has(conjugation.id) && isSelected);
                
                return (
                  <button
                    key={conjugation.id}
                    onClick={() => handleConjugationClick(conjugation.id)}
                    disabled={submitted || isMatched}
                    className={`w-full p-4 text-left border-2 ${
                      submitted
                        ? isCorrect
                          ? "border-green-500 bg-green-50"
                          : isWrong
                          ? "border-red-500 bg-red-100"
                          : "border-stone-200 bg-stone-50"
                        : isSelected
                        ? "border-stone-600 bg-stone-100"
                        : wrongPair?.conjugationId === conjugation.id
                        ? "border-red-500 bg-red-100"
                        : isMatched
                        ? "border-green-500 bg-green-50"
                        : "border-stone-300 bg-white"
                    } disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400`}
                    dir="rtl"
                  >
                    <div className="text-stone-800 font-medium mb-1" dir="rtl">
                      {conjugation.arabic}
                    </div>
                    <div className="text-stone-600 text-sm">
                      {conjugation.transliteration}
                    </div>
                    {submitted && isCorrect && (
                      <div className="text-green-600 text-xs mt-1">✓ Correct</div>
                    )}
                    {submitted && isWrong && (
                      <div className="text-red-600 text-xs mt-1">✗ Incorrect</div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="text-center">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={!allMatched}
              className="px-8 py-3 border border-stone-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400"
            >
              Submit
            </button>
          ) : (
            <div>
              <div className="mb-6 p-6 bg-white border border-stone-300">
                <h3 className="text-lg font-light mb-4">All Conjugations:</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                  {["past", "present", "future"].map((tense) => (
                    <div key={tense} className="bg-stone-50 p-4">
                      <h4 className="text-sm font-medium text-stone-700 mb-3 capitalize border-b border-stone-200 pb-2">
                        {tense}
                      </h4>
                      <div className="space-y-2 text-sm">
                        {selectedVerb.conjugations.map((conj, idx) => {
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
              <button
                onClick={handleNextVerb}
                className="px-8 py-3 border border-stone-300 bg-white hover:border-stone-400"
              >
                Next Verb
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

