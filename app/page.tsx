import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 font-sans">
      <main className="flex w-full max-w-4xl flex-col items-center gap-12 py-16 px-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">
            Social Studies Super Quiz
          </h1>
          <p className="text-xl text-gray-600">
            Test your knowledge with interactive quizzes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          <Link
            href="/chapter-1"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-blue-600 mb-2">01</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 1 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                69 questions covering all topics from Chapter 1
              </p>
              <div className="flex items-center text-blue-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-2"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-green-600 mb-2">02</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 2 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                90 questions covering all topics from Chapter 2
              </p>
              <div className="flex items-center text-green-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-3"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-purple-600 mb-2">03</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 3 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                100 questions covering all topics from Chapter 3
              </p>
              <div className="flex items-center text-purple-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-4"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-orange-600 mb-2">04</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 4 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                166 questions covering all topics from Chapter 4
              </p>
              <div className="flex items-center text-orange-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-5"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-pink-600 mb-2">05</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 5 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                120 questions covering all topics from Chapter 5
              </p>
              <div className="flex items-center text-pink-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-6"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-teal-600 mb-2">06</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 6 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                150 questions covering all topics from Chapter 6
              </p>
              <div className="flex items-center text-teal-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-7"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-red-600 mb-2">07</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 7 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                30 questions covering all topics from Chapter 7
              </p>
              <div className="flex items-center text-red-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-8"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-indigo-600 mb-2">08</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 8 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                58 questions covering all topics from Chapter 8
              </p>
              <div className="flex items-center text-indigo-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-9"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-amber-600 mb-2">09</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 9 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                61 questions covering all topics from Chapter 9
              </p>
              <div className="flex items-center text-amber-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-10"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-cyan-600 mb-2">10</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 10 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                59 questions covering all topics from Chapter 10
              </p>
              <div className="flex items-center text-cyan-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/chapter-11"
            className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-lime-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="text-4xl font-bold text-lime-600 mb-2">11</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Chapter 11 Quiz
              </h2>
              <p className="text-gray-600 mb-4">
                65 questions covering all topics from Chapter 11
              </p>
              <div className="flex items-center text-lime-600 font-medium">
                Start Quiz
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            How it works:
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-blue-600 font-bold mr-2">1.</span>
              Select a chapter quiz to begin
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 font-bold mr-2">2.</span>
              Answer all multiple choice questions
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 font-bold mr-2">3.</span>
              Submit your answers to see your score
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 font-bold mr-2">4.</span>
              Review correct answers and retake if needed
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
