"use client";

import { useState, useEffect } from "react";
import { newWords, NewWord, Conjugation } from "@/data/new-words";
import Link from "next/link";

type Tense = "past" | "present" | "future";

export default function Conjugate() {
  const [selectedVerb, setSelectedVerb] = useState<NewWord | null>(null);
  const [availableVerbs, setAvailableVerbs] = useState<NewWord[]>([]);
  const [pronouns, setPronouns] = useState<Conjugation[]>([]);
  const [conjugations, setConjugations] = useState<Conjugation[]>([]);
  const [selectedPronoun, setSelectedPronoun] = useState<string | null>(null);
  const [selectedConjugation, setSelectedConjugation] = useState<string | null>(null);
  const [matches, setMatches] = useState<Set<string>>(new Set());
  const [wrongPair, setWrongPair] = useState<{ pronounId: string; conjugationId: string } | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedTense, setSelectedTense] = useState<Tense>("present");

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
    const allConjugations = verb.conjugations || [];
    const shuffledPronouns = [...allConjugations].sort(() => Math.random() - 0.5);
    const shuffledConjugations = [...allConjugations].sort(() => Math.random() - 0.5);
    setPronouns(shuffledPronouns);
    setConjugations(shuffledConjugations);
    setSelectedPronoun(null);
    setSelectedConjugation(null);
    setMatches(new Set());
    setWrongPair(null);
    setSubmitted(false);
    setScore(0);
  };

  const handlePronounClick = (pronounId: string) => {
    if (submitted || matches.has(pronounId)) return;
    setWrongPair(null);
    if (selectedPronoun === pronounId) {
      setSelectedPronoun(null);
    } else {
      setSelectedPronoun(pronounId);
      if (selectedConjugation) {
        checkMatch(pronounId, selectedConjugation);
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
      if (selectedPronoun) {
        checkMatch(selectedPronoun, conjugationId);
      }
    }
  };

  const checkMatch = (pronounId: string, conjugationId: string) => {
    const pronoun = pronouns.find((p) => `${selectedVerb?.id}-${p.pronoun}` === pronounId);
    const conjugation = conjugations.find((c) => `${selectedVerb?.id}-${c.pronoun}` === conjugationId);
    
    if (pronoun && conjugation && pronoun.pronoun === conjugation.pronoun) {
      setMatches(new Set([...matches, pronounId, conjugationId]));
      setSelectedPronoun(null);
      setSelectedConjugation(null);
    } else {
      setWrongPair({ pronounId, conjugationId });
      setSelectedPronoun(null);
      setSelectedConjugation(null);
    }
  };

  const handleSubmit = () => {
    let correct = 0;
    
    pronouns.forEach((pronoun) => {
      const pronounId = `${selectedVerb?.id}-${pronoun.pronoun}`;
      if (matches.has(pronounId)) {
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

  const getConjugationText = (conjugation: Conjugation, tense: Tense) => {
    switch (tense) {
      case "past":
        return conjugation.past;
      case "present":
        return conjugation.present;
      case "future":
        return conjugation.future;
    }
  };

  if (!selectedVerb || !selectedVerb.conjugations || selectedVerb.conjugations.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-stone-600">Loading verbs with conjugations...</p>
      </div>
    );
  }

  const allMatched = matches.size === pronouns.length * 2;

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
          <h1 className="text-3xl font-light mb-2">Conjugation Match</h1>
          <p className="text-stone-600 mb-4">
            Match pronouns with their verb conjugations
          </p>
          <div className="mb-4">
            <p className="text-xl text-stone-800 mb-2">
              Verb: <span className="font-medium">{selectedVerb.english}</span>
            </p>
            <p className="text-stone-600 text-lg mb-4" dir="rtl">
              {selectedVerb.arabic} - {selectedVerb.transliteration}
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setSelectedTense("past")}
                className={`px-4 py-2 border ${
                  selectedTense === "past"
                    ? "border-stone-600 bg-stone-100"
                    : "border-stone-300 bg-white"
                } hover:border-stone-400`}
              >
                Past
              </button>
              <button
                onClick={() => setSelectedTense("present")}
                className={`px-4 py-2 border ${
                  selectedTense === "present"
                    ? "border-stone-600 bg-stone-100"
                    : "border-stone-300 bg-white"
                } hover:border-stone-400`}
              >
                Present
              </button>
              <button
                onClick={() => setSelectedTense("future")}
                className={`px-4 py-2 border ${
                  selectedTense === "future"
                    ? "border-stone-600 bg-stone-100"
                    : "border-stone-300 bg-white"
                } hover:border-stone-400`}
              >
                Future
              </button>
            </div>
          </div>
          {submitted && (
            <div className="mb-4">
              <p className="text-xl text-stone-800">
                Score: {score} / {pronouns.length}
              </p>
              {score === pronouns.length && (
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
              Pronouns
            </h2>
            <div className="space-y-3">
              {pronouns.map((pronoun) => {
                const pronounId = `${selectedVerb.id}-${pronoun.pronoun}`;
                const isMatched = matches.has(pronounId);
                const isSelected = selectedPronoun === pronounId;
                return (
                  <button
                    key={pronounId}
                    onClick={() => handlePronounClick(pronounId)}
                    disabled={submitted || isMatched}
                    className={`w-full p-4 text-left border-2 ${
                      isSelected
                        ? "border-stone-600 bg-stone-100"
                        : wrongPair?.pronounId === pronounId
                        ? "border-red-500 bg-red-100"
                        : isMatched
                        ? "border-green-500 bg-green-50"
                        : "border-stone-300 bg-white"
                    } disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400`}
                  >
                    <div className="text-stone-800 font-medium">
                      {pronoun.pronounEnglish}
                    </div>
                    <div className="text-stone-600 text-sm">{pronoun.pronoun}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-light mb-4 text-center border-b border-stone-300 pb-2">
              Conjugations ({selectedTense})
            </h2>
            <div className="space-y-3">
              {conjugations.map((conjugation) => {
                const conjugationId = `${selectedVerb.id}-${conjugation.pronoun}`;
                const isMatched = matches.has(conjugationId);
                const isSelected = selectedConjugation === conjugationId;
                const tenseForm = getConjugationText(conjugation, selectedTense);
                return (
                  <button
                    key={conjugationId}
                    onClick={() => handleConjugationClick(conjugationId)}
                    disabled={submitted || isMatched}
                    className={`w-full p-4 text-left border-2 ${
                      isSelected
                        ? "border-stone-600 bg-stone-100"
                        : wrongPair?.conjugationId === conjugationId
                        ? "border-red-500 bg-red-100"
                        : isMatched
                        ? "border-green-500 bg-green-50"
                        : "border-stone-300 bg-white"
                    } disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400`}
                    dir="rtl"
                  >
                    <div className="text-stone-800 font-medium mb-1" dir="rtl">
                      {tenseForm.arabic}
                    </div>
                    <div className="text-stone-600 text-sm">
                      {tenseForm.transliteration}
                    </div>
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
                <h3 className="text-lg font-light mb-4">
                  Correct Answers ({selectedTense}):
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  {selectedVerb.conjugations.map((conj, idx) => {
                    const tenseForm = getConjugationText(conj, selectedTense);
                    return (
                      <div
                        key={idx}
                        className="flex justify-between items-center border-b border-stone-200 pb-2"
                      >
                        <span className="text-stone-800">{conj.pronounEnglish}</span>
                        <div className="text-right">
                          <span className="text-stone-600" dir="rtl">
                            {tenseForm.arabic}
                          </span>
                          <span className="text-stone-500 text-sm ml-2">
                            ({tenseForm.transliteration})
                          </span>
                        </div>
                      </div>
                    );
                  })}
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
