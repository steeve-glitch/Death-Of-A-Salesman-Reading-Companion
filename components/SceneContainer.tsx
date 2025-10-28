
import React, { useState, useEffect } from 'react';
import { Scene } from '../types';
import { CHARACTERS, SYMBOLS, THEMES } from '../constants';

import Card from './Card';
import SceneAnalysis from './SceneAnalysis';
import ReadingCompQuiz from './ReadingCompQuiz';
import StealCharacterizationActivity from './StealCharacterizationActivity';
import QuoteAnalysis from './QuoteAnalysis';
import SymbolCharacterGame from './SymbolCharacterGame';
import ThemeTracker from './ThemeTracker';
import AnalysisReflection from './AnalysisReflection';

interface SceneContainerProps {
  scene: Scene;
  onComplete: () => void;
}

const SceneContainer: React.FC<SceneContainerProps> = ({ scene, onComplete }) => {
  const [activityStep, setActivityStep] = useState(0);

  useEffect(() => {
    // Reset activity step when the scene changes to ensure we start from the first activity.
    setActivityStep(0);
  }, [scene.id]);

  const advanceToNextActivity = () => {
    setActivityStep(prevStep => prevStep + 1);
  };

  const handleFinalActivityComplete = () => {
    onComplete(); // Mark scene as complete for main navigation
    advanceToNextActivity(); // Advance state to show completion message
  };

  // Array of activities for the current scene
  const activityComponents = [
    <SceneAnalysis
      key="analysis"
      sceneSummary={scene.summary}
      clickableCharacters={CHARACTERS}
      clickableSymbols={SYMBOLS}
      onComplete={advanceToNextActivity}
    />,
    <ReadingCompQuiz
      key="reading-comp"
      questions={scene.readingCompData}
      onComplete={advanceToNextActivity}
    />,
    <StealCharacterizationActivity
      key="steal"
      data={scene.stealData}
      onComplete={advanceToNextActivity}
    />,
    <QuoteAnalysis
      key="quote"
      quotes={[scene.quote]}
      onComplete={advanceToNextActivity}
    />,
    <SymbolCharacterGame
      key="game"
      gameData={scene.gameData}
      onComplete={advanceToNextActivity}
    />,
    <AnalysisReflection
        key="reflection"
        question={scene.reflectionPrompt}
        clickableCharacters={CHARACTERS}
        clickableSymbols={SYMBOLS}
        onComplete={handleFinalActivityComplete}
    />,
  ];

  const activityTitles = [
    '1. Scene Summary & Key Elements',
    '2. Reading Comprehension Check',
    '3. STEAL Characterization',
    '4. Key Quote Analysis',
    '5. Symbol & Character Challenge',
    '6. Scene Reflection',
  ];

  // If all activities are done, show a completion message.
  if (activityStep >= activityComponents.length) {
    return (
      <div className="max-w-4xl mx-auto text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-green-600 dark:text-green-400">
          Scene Complete!
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          You've finished all activities for this scene. Use the "Next" button
          below to continue.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
          {scene.title}
        </h2>
        <p className="text-lg text-gray-500 dark:text-gray-400">
          Act 1, Scene {scene.id.slice(-1)}
        </p>
      </div>

      <ThemeTracker sceneThemes={scene.themes} allThemes={THEMES} />

      <div className="relative">
        <div className="flex items-center" aria-hidden="true">
          <div className="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
          <span className="flex-shrink mx-4 text-sm font-medium text-gray-500 dark:text-gray-400">
            ACTIVITIES ({activityStep + 1} of {activityComponents.length})
          </span>
          <div className="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
        </div>
      </div>

      <Card title={activityTitles[activityStep]}>
        {activityComponents[activityStep]}
      </Card>
    </div>
  );
};

export default SceneContainer;