import React, { useState } from 'react';
import BackgroundInfo from './components/BackgroundInfo';
import CharacterMap from './components/CharacterMap';
import SceneContainer from './components/SceneContainer';
import Navigation from './components/Navigation';
import MagicSentenceActivity from './components/MagicSentenceActivity';
import { ACT1_SCENES, MAGIC_SENTENCE_FOCUS_AREAS } from './constants';

const sceneIds = ACT1_SCENES.map(s => s.id);
const pages = [
  'intro',
  'character-map',
  ...sceneIds.slice(0, 2), // act1-scene1, act1-scene2
  'magic-sentence',
  ...sceneIds.slice(2), // The rest of the scenes
];

const StudentApp: React.FC = () => {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [completionStatus, setCompletionStatus] = useState<boolean[]>(Array(pages.length).fill(false));

  const markPageAsComplete = (index: number) => {
    if (completionStatus[index]) return; // Avoid unnecessary re-renders
    setCompletionStatus(prevStatus => {
      const newStatus = [...prevStatus];
      newStatus[index] = true;
      return newStatus;
    });
  };

  const handleNext = () => {
    if (currentPageIndex < pages.length - 1) {
      setCurrentPageIndex(currentPageIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
    }
  };

  const handleGenericComplete = () => {
    markPageAsComplete(currentPageIndex);
    handleNext();
  };

  const renderCurrentPage = () => {
    const currentPage = pages[currentPageIndex];

    if (currentPage === 'intro') {
      return (
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-4 text-center text-gray-800 dark:text-white">Background Information</h2>
            <BackgroundInfo onComplete={handleGenericComplete} />
          </div>
        </div>
      );
    }

    if (currentPage === 'magic-sentence') {
        return (
          <div className="max-w-4xl mx-auto">
            <MagicSentenceActivity 
              focusAreas={MAGIC_SENTENCE_FOCUS_AREAS} 
              onComplete={handleGenericComplete} 
            />
          </div>
        );
    }

    if (currentPage === 'character-map') {
        return <CharacterMap onComplete={handleGenericComplete} />;
    }

    const sceneData = ACT1_SCENES.find(scene => scene.id === currentPage);
    if (sceneData) {
      const isLastScene = currentPageIndex === pages.length - 1;
      return (
        <SceneContainer 
          scene={sceneData} 
          onComplete={() => {
            markPageAsComplete(currentPageIndex);
            if (isLastScene) {
                setTimeout(() => alert("Congratulations! You've completed Act 1."), 100);
            }
          }}
        />
      );
    }

    return <div>Page not found.</div>;
  };
  
  const isNextDisabled = currentPageIndex === pages.length - 1;

  return (
    <div className="flex flex-col min-h-[80vh] justify-between">
      <div className="flex-grow">
        {renderCurrentPage()}
      </div>
      <Navigation
        onPrev={handlePrev}
        onNext={handleNext}
        isPrevDisabled={currentPageIndex === 0}
        isNextDisabled={isNextDisabled}
        currentIndex={currentPageIndex}
        totalPages={pages.length}
        completionStatus={completionStatus}
      />
    </div>
  );
};

export default StudentApp;