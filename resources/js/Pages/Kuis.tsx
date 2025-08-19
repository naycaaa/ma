import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface Question {
  type: 'multiple' | 'truefalse';
  question: string;
  options: string[];
  answer: string;
  image?: string;
  audio?: string;
}

const allQuestions: Question[] = [
  {
    type: 'multiple',
    question: 'Which animal is this?',
    image: '/images/dog.jpg',
    options: ['Cat', 'Dog', 'Fish', 'Bird'],
    answer: 'Dog',
  },
  {
    type: 'truefalse',
    question: 'The sound you hear is a cow.',
    audio: '/sounds/cow.mp3',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    type: 'truefalse',
    question: 'Apple is a fruit.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    type: 'multiple',
    question: 'What letter comes after A?',
    options: ['B', 'C', 'D', 'Z'],
    answer: 'B',
  },
  {
    type: 'truefalse',
    question: 'Sky is green.',
    options: ['True', 'False'],
    answer: 'False',
  },
  {
    type: 'multiple',
    question: 'Which one is an animal?',
    options: ['Ball', 'Cat', 'Car', 'Book'],
    answer: 'Cat',
  },
];

export default function QuizPage() {
  const [quizType, setQuizType] = useState<'multiple' | 'truefalse' | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const filteredQuestions = quizType ? allQuestions.filter((q) => q.type === quizType) : [];
  const currentQuestion = filteredQuestions[currentIndex];

  const handleAnswer = (option: string) => {
    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }

    if (currentIndex + 1 < filteredQuestions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center p-6 relative font-[Comic Sans MS, cursive]">
      <Head title="Quiz" />
      

      {/* Background decorations */}
      <img src="/images/stars.png" className="absolute top-0 left-0 w-32 opacity-30 animate-spin-slow" alt="stars" />
      <img src="/images/rainbow.png" className="absolute bottom-0 right-0 w-48 opacity-40" alt="rainbow" />

      <div className="bg-white shadow-2xl rounded-[2rem] p-8 w-full max-w-3xl text-center border-8 border-yellow-300 relative z-10">
        {!quizType && (
          <>
            <h1 className="text-4xl font-extrabold mb-6 text-pink-600 animate-bounce">🧩 Let's Play a Quiz! 🧩</h1>
            <div className="flex flex-wrap justify-center gap-6">
              <Button className="bg-yellow-300 hover:bg-yellow-400 text-black text-lg px-6 py-4 rounded-full shadow-md" onClick={() => setQuizType('multiple')}>
                📝 Multiple Choice
              </Button>
              <Button className="bg-green-300 hover:bg-green-400 text-black text-lg px-6 py-4 rounded-full shadow-md" onClick={() => setQuizType('truefalse')}>
                ✅ True / False
              </Button>
            </div>
          </>
        )}
  
        {quizType && !finished && (
          <>
            <h2 className="text-2xl font-bold mb-4 text-purple-700 animate-pulse">
              🎈 Question {currentIndex + 1} of {filteredQuestions.length}
            </h2>

            {currentQuestion.image && (
              <img
                src={currentQuestion.image}
                alt="question"
                className="mx-auto w-60 h-44 object-cover rounded-2xl border-4 border-pink-300 mb-4"
              />
            )}

            {currentQuestion.audio && (
              <audio
                src={currentQuestion.audio}
                controls
                className="mx-auto mb-4"
              />
            )}

            <p className="text-xl font-semibold text-pink-700 mb-6 bg-yellow-100 p-4 rounded-3xl shadow-inner border-2 border-pink-200">
              🎵 {currentQuestion.question}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="bg-pink-200 hover:bg-pink-300 text-lg text-black rounded-full py-4 shadow-lg"
                >
                  {option}
                </Button>
              ))}
            </div>
          </>
        )}

        {finished && (
          <>
            <h2 className="text-3xl font-extrabold text-green-700 animate-bounce">🎊 You Did It! 🎊</h2>
            <p className="text-2xl mt-4 text-purple-800 font-bold">🏆 Your Score: {score} / {filteredQuestions.length}</p>
            <Button
              className="mt-6 bg-sky-300 hover:bg-sky-400 text-black px-6 py-4 rounded-full shadow-md"
              onClick={() => {
                setQuizType(null);
                setCurrentIndex(0);
                setScore(0);
                setFinished(false);
              }}
            >
              🔁 Play Again
            </Button>
          </>
        )}
      </div>
    </div>
  );
}