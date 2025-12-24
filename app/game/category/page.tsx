"use client";

import { useState, useEffect } from "react";
import { words, Word } from "@/data/words";
import Link from "next/link";

type QuestionType = "english" | "transliteration" | "arabic";

export default function Category() {
  const [questions, setQuestions] = useState<Word[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Map<number, string>>(new Map());
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [questionType, setQuestionType] = useState<QuestionType>("english");

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 10);
    setQuestions(selected);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers(new Map());
    setShowResult(false);
    setScore(0);
    const types: QuestionType[] = ["english", "transliteration", "arabic"];
    setQuestionType(types[Math.floor(Math.random() * types.length)]);
  };

  const currentQuestion = questions[currentQuestionIndex];
  const allOptions = questions
    .filter((q) => q.id !== currentQuestion?.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = currentQuestion
    ? [currentQuestion, ...allOptions].sort(() => Math.random() - 0.5)
    : [];

  const handleAnswerSelect = (wordId: string) => {
    if (showResult) return;
    setSelectedAnswer(wordId);
    const newAnswers = new Map(answers);
    newAnswers.set(currentQuestionIndex, wordId);
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(answers.get(currentQuestionIndex + 1) || null);
      setShowResult(false);
    } else {
      calculateScore();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(answers.get(currentQuestionIndex - 1) || null);
      setShowResult(false);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answerId, questionIndex) => {
      if (questions[questionIndex]?.id === answerId) {
        correct++;
      }
    });
    setScore(correct);
    setShowResult(true);
  };

  const getQuestionText = (word: Word, type: QuestionType) => {
    switch (type) {
      case "english":
        return word.english;
      case "transliteration":
        return word.transliteration;
      case "arabic":
        return word.arabic;
    }
  };

  const getAnswerText = (word: Word, type: QuestionType) => {
    switch (type) {
      case "english":
        return (
          <div>
            <div className="text-stone-600 text-sm mb-1">
              {word.transliteration}
            </div>
            <div className="text-stone-800" dir="rtl">
              {word.arabic}
            </div>
          </div>
        );
      case "transliteration":
        return (
          <div>
            <div className="text-stone-800 mb-1">{word.english}</div>
            <div className="text-stone-700" dir="rtl">
              {word.arabic}
            </div>
          </div>
        );
      case "arabic":
        return (
          <div>
            <div className="text-stone-800 mb-1">{word.english}</div>
            <div className="text-stone-600 text-sm">
              {word.transliteration}
            </div>
          </div>
        );
    }
  };

  const getQuestionLabel = (type: QuestionType) => {
    switch (type) {
      case "english":
        return "What does this mean?";
      case "transliteration":
        return "What does this transliteration mean?";
      case "arabic":
        return "What does this Arabic word mean?";
    }
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-stone-600">Loading...</p>
      </div>
    );
  }

  const isCorrect = selectedAnswer === currentQuestion?.id;
  const hasAnswered = selectedAnswer !== null;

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
          <h1 className="text-3xl font-light mb-2">Quiz Challenge</h1>
          <p className="text-stone-600 mb-4">
            Test your knowledge of Lebanese Arabic!
          </p>
          {showResult && currentQuestionIndex === questions.length - 1 ? (
            <div className="mb-6">
              <p className="text-2xl text-stone-800 mb-2">
                Score: {score} / {questions.length}
              </p>
              {score === questions.length && (
                <p className="text-stone-600 text-lg">
                  Masha'Allah! Allah hu akbar! Perfect score!
                </p>
              )}
              {score >= questions.length * 0.8 && score < questions.length && (
                <p className="text-stone-600">Masha'Allah! Great job!</p>
              )}
            </div>
          ) : (
            <div className="mb-4">
              <p className="text-stone-600">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
            </div>
          )}
        </div>

        {!showResult || currentQuestionIndex < questions.length - 1 ? (
          <>
            <div className="mb-8">
              <div className="bg-white border-2 border-stone-300 p-8 mb-6">
                <p className="text-stone-600 mb-4 text-sm uppercase">
                  {getQuestionLabel(questionType)}
                </p>
                <div
                  className={`text-4xl text-center ${
                    questionType === "arabic" ? "text-stone-800" : "text-stone-800"
                  }`}
                  dir={questionType === "arabic" ? "rtl" : "ltr"}
                >
                  {currentQuestion &&
                    getQuestionText(currentQuestion, questionType)}
                </div>
              </div>

              <div className="space-y-3">
                {options.map((option) => {
                  const isSelected = selectedAnswer === option.id;
                  const isCorrectOption = option.id === currentQuestion?.id;
                  const showFeedback = hasAnswered && showResult;

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleAnswerSelect(option.id)}
                      disabled={showResult}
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
                      } disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
                    >
                      {getAnswerText(option, questionType)}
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
                disabled={currentQuestionIndex === 0}
                className="px-6 py-3 border border-stone-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-stone-400"
              >
                Previous
              </button>

              {hasAnswered && !showResult && (
                <button
                  onClick={() => setShowResult(true)}
                  className="px-6 py-3 border border-stone-300 bg-white hover:border-stone-400"
                >
                  Check Answer
                </button>
              )}

              {showResult && (
                <button
                  onClick={handleNext}
                  className="px-6 py-3 border border-stone-300 bg-white hover:border-stone-400"
                >
                  {currentQuestionIndex < questions.length - 1
                    ? "Next"
                    : "See Results"}
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="text-center">
            <div className="mb-6 p-6 bg-white border border-stone-300">
              <h3 className="text-lg font-light mb-4">Review Your Answers</h3>
              <div className="space-y-3 text-left">
                {questions.map((question, idx) => {
                  const userAnswer = answers.get(idx);
                  const isCorrect = question.id === userAnswer;
                  return (
                    <div
                      key={question.id}
                      className={`p-3 border ${
                        isCorrect
                          ? "border-green-300 bg-green-50"
                          : "border-red-300 bg-red-50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="text-stone-800 font-medium mb-1">
                            Q{idx + 1}: {getQuestionText(question, questionType)}
                          </div>
                          <div className="text-sm text-stone-600">
                            Your answer:{" "}
                            {userAnswer
                              ? getAnswerText(
                                  words.find((w) => w.id === userAnswer)!,
                                  questionType
                                )
                              : "Not answered"}
                          </div>
                          {!isCorrect && (
                            <div className="text-sm text-green-700 mt-1">
                              Correct:{" "}
                              {getAnswerText(question, questionType)}
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          {isCorrect ? (
                            <span className="text-green-600">✓</span>
                          ) : (
                            <span className="text-red-600">✗</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <button
              onClick={startNewGame}
              className="px-8 py-3 border border-stone-300 bg-white hover:border-stone-400"
            >
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
