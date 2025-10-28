import React, { useState } from 'react';
import { ReadingCompQuestion, ReadingCompOption } from '../types';

interface OpeningStageDirectionsQuizProps {
  questions: ReadingCompQuestion[];
  onComplete: () => void;
}

const OpeningStageDirectionsQuiz: React.FC<OpeningStageDirectionsQuizProps> = ({ questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<ReadingCompOption | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionSelect = (option: ReadingCompOption) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete();
    }
  };

  const getButtonClass = (option: ReadingCompOption) => {
    if (!isAnswered) {
      return "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600";
    }
    if (option.isCorrect) {
      return "bg-green-500 text-white";
    }
    if (option === selectedOption) {
      return "bg-red-500 text-white";
    }
    return "bg-gray-200 dark:bg-gray-700 opacity-50";
  };

  return (
    <div className="p-4 space-y-6">
      <p className="text-lg font-medium text-gray-700 dark:text-gray-300">{currentQuestion.question}</p>
      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionSelect(option)}
            disabled={isAnswered}
            className={`w-full text-left p-3 rounded-md transition-colors ${getButtonClass(option)}`}
          >
            {option.text}
          </button>
        ))}
      </div>
      {isAnswered && (
        <div className={`p-4 rounded-md ${selectedOption?.isCorrect ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
          <p className={`font-bold ${selectedOption?.isCorrect ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>
            {selectedOption?.feedback || (selectedOption?.isCorrect ? "That's right!" : "Not quite.")}
          </p>
          <p className="text-gray-700 dark:text-gray-300 mt-2">{currentQuestion.explanation}</p>
        </div>
      )}
      <div className="text-center">
        <button 
          onClick={handleNext} 
          disabled={!isAnswered}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Activity'}
        </button>
      </div>
    </div>
  );
};

export default OpeningStageDirectionsQuiz;