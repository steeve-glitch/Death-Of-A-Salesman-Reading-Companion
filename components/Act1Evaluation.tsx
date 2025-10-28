import React, { useState } from 'react';

interface Act1EvaluationProps {
  prompts: { title: string; prompt: string }[];
  onComplete: () => void;
}

const Act1Evaluation: React.FC<Act1EvaluationProps> = ({ prompts, onComplete }) => {
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(prompts.length).fill(''));

  const currentPrompt = prompts[currentPromptIndex];
  const isLastPrompt = currentPromptIndex === prompts.length - 1;

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newAnswers = [...answers];
    newAnswers[currentPromptIndex] = e.target.value;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (!isLastPrompt) {
      setCurrentPromptIndex(currentPromptIndex + 1);
    } else {
      onComplete();
    }
  };
  
  const handleBack = () => {
    if (currentPromptIndex > 0) {
        setCurrentPromptIndex(currentPromptIndex - 1);
    }
  }

  const isComplete = answers[currentPromptIndex].trim().length > 20;

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-xl font-semibold text-gray-800 dark:text-white">{currentPrompt.title}</h4>
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {currentPromptIndex + 1} / {prompts.length}
        </span>
      </div>
      
      <p className="text-gray-700 dark:text-gray-300">
        {currentPrompt.prompt}
      </p>

      <textarea
        value={answers[currentPromptIndex]}
        onChange={handleTextChange}
        className="w-full h-40 p-3 border rounded-md bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        placeholder="Write your reflection here (at least 20 characters)..."
      />

      <div className="flex justify-between items-center pt-4">
         <button
          onClick={handleBack}
          disabled={currentPromptIndex === 0}
          className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:bg-gray-300 dark:disabled:bg-gray-600"
        >
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={!isComplete}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLastPrompt ? 'Finish Evaluation' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Act1Evaluation;