"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import questionsData from "@/data/chapter-2.json";

interface Question {
  id: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  answer: string;
  sourcePages: number[];
}

export default function Chapter2Quiz() {
  const questions: Question[] = questionsData;
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    document.title = "Chapter 2 Quiz - Social Studies Super Quiz";
  }, []);

  // If no questions, show message
  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Chapter 2 Quiz
            </h1>
            <p className="text-gray-600 mb-8">
              Questions for Chapter 2 are not yet available.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleAnswerChange = (questionId: string, answerKey: string) => {
    if (!submitted) {
      setUserAnswers({
        ...userAnswers,
        [questionId]: answerKey,
      });
    }
  };

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach((question) => {
      if (userAnswers[question.id] === question.answer) {
        correctCount++;
      }
    });
    setScore(correctCount);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getAnswerClassName = (questionId: string, optionKey: string) => {
    if (!submitted) {
      return userAnswers[questionId] === optionKey
        ? "bg-blue-100 border-blue-500"
        : "bg-white border-gray-300";
    }

    const question = questions.find((q) => q.id === questionId);
    if (!question) return "bg-white border-gray-300";

    const isCorrectAnswer = optionKey === question.answer;
    const isUserAnswer = userAnswers[questionId] === optionKey;

    if (isCorrectAnswer) {
      return "bg-green-100 border-green-500";
    }
    if (isUserAnswer && !isCorrectAnswer) {
      return "bg-red-100 border-red-500";
    }
    return "bg-white border-gray-300";
  };

  const answeredCount = Object.keys(userAnswers).length;
  const progress = (answeredCount / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Chapter 2 Quiz
            </h1>
            <p className="text-gray-600">
              Answer all {questions.length} questions and click submit to see
              your score
            </p>
          </div>

          {!submitted && (
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Progress: {answeredCount} / {questions.length}
                </span>
                <span className="text-sm font-medium text-gray-700">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          {submitted && (
            <div className="mb-8 p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
              <h2 className="text-2xl font-bold text-blue-900 mb-2">
                Your Score: {score} / {questions.length}
              </h2>
              <div className="text-lg text-blue-800 mb-2">
                Percentage: {Math.round((score / questions.length) * 100)}%
              </div>
              <p className="text-blue-700">
                {score === questions.length
                  ? "🎉 Perfect score! Excellent work!"
                  : score >= questions.length * 0.9
                    ? "⭐ Outstanding! Almost perfect!"
                    : score >= questions.length * 0.7
                      ? "👍 Great job! Keep it up!"
                      : score >= questions.length * 0.5
                        ? "📚 Good effort! Review the incorrect answers."
                        : "💪 Keep studying and try again!"}
              </p>
            </div>
          )}

          <div className="space-y-8">
            {questions.map((question, qIndex) => (
              <div
                key={question.id}
                className="border-b border-gray-200 pb-6 last:border-b-0"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {qIndex + 1}. {question.question}
                </h3>
                <div className="space-y-3">
                  {Object.entries(question.options).map(([key, value]) => (
                    <label
                      key={key}
                      className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-colors ${getAnswerClassName(
                        question.id,
                        key,
                      )} ${!submitted ? "hover:bg-gray-50" : "cursor-default"}`}
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        checked={userAnswers[question.id] === key}
                        onChange={() => handleAnswerChange(question.id, key)}
                        disabled={submitted}
                        className="mr-3 mt-1 h-4 w-4 shrink-0"
                      />
                      <span className="text-gray-800 flex-1">
                        <strong>{key}.</strong> {value}
                      </span>
                      {submitted && key === question.answer && (
                        <span className="ml-3 text-green-600 font-semibold shrink-0">
                          ✓ Correct
                        </span>
                      )}
                      {submitted &&
                        userAnswers[question.id] === key &&
                        key !== question.answer && (
                          <span className="ml-3 text-red-600 font-semibold shrink-0">
                            ✗ Wrong
                          </span>
                        )}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {!submitted && (
            <div className="mt-8 flex flex-col items-center gap-4">
              <button
                onClick={handleSubmit}
                disabled={answeredCount !== questions.length}
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Submit Answers
              </button>
              {answeredCount < questions.length && (
                <p className="text-sm text-gray-600">
                  Please answer all questions before submitting (
                  {questions.length - answeredCount} remaining)
                </p>
              )}
            </div>
          )}

          {submitted && (
            <div className="mt-8 flex justify-center gap-4">
              <button
                onClick={() => {
                  setUserAnswers({});
                  setSubmitted(false);
                  setScore(0);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors"
              >
                Retake Quiz
              </button>
              <Link
                href="/"
                className="px-8 py-3 bg-gray-600 text-white font-semibold rounded-lg shadow-md hover:bg-gray-700 transition-colors"
              >
                Back to Home
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
