
import React from 'react';

interface BackgroundInfoProps {
    onComplete: () => void;
}

const BackgroundInfo: React.FC<BackgroundInfoProps> = ({ onComplete }) => {
  return (
    <div className="p-4 space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
      <h4 className="text-xl font-semibold text-gray-800 dark:text-white">About the Play</h4>
      <p>
        "Death of a Salesman" was written by American playwright Arthur Miller and first performed in 1949. It is widely considered to be one of the greatest plays of the 20th century. The play is a critique of the American Dream and the pressures of a capitalist society on the individual.
      </p>
      
      <h4 className="text-xl font-semibold text-gray-800 dark:text-white pt-2">The American Dream</h4>
      <p>
        A central theme of the play is the "American Dream" – the idea that anyone in the United States can achieve success and prosperity through hard work, determination, and initiative. The main character, Willy Loman, has spent his life chasing this dream, but as we see in the play, the reality is far more complicated and often heartbreaking.
      </p>
      
      <h4 className="text-xl font-semibold text-gray-800 dark:text-white pt-2">Structure: Realism and Expressionism</h4>
      <p>
        Miller uses a unique structure that blends realistic scenes from the present with "expressionistic" scenes that represent Willy's memories, dreams, and hallucinations. Pay close attention to how the lighting and music change to signal these shifts in time and consciousness.
      </p>
      
      <div className="text-center pt-4">
        <button onClick={onComplete} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Start Lesson
        </button>
      </div>
    </div>
  );
};

export default BackgroundInfo;
