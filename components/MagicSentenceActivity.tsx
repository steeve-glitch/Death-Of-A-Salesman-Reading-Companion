import React, { useState } from 'react';
import { MagicSentenceFocusArea } from '../types';
import Card from './Card';
import Chatbot from './Chatbot';

interface MagicSentenceActivityProps {
  focusAreas: MagicSentenceFocusArea[];
  onComplete: () => void;
}

const MagicSentenceActivity: React.FC<MagicSentenceActivityProps> = ({ focusAreas, onComplete }) => {
  const [step, setStep] = useState<'intro' | 'activity'>('intro');
  const [currentAreaIndex, setCurrentAreaIndex] = useState(0);
  const [studentSentence, setStudentSentence] = useState('');
  const [isModelVisible, setModelVisible] = useState(false);
  
  const currentArea = focusAreas[currentAreaIndex];
  const isLastArea = currentAreaIndex === focusAreas.length - 1;

  const handleNextArea = () => {
    if (!isLastArea) {
      setCurrentAreaIndex(currentAreaIndex + 1);
      setStudentSentence('');
      setModelVisible(false);
    }
  };
  
  const handlePrevArea = () => {
    if (currentAreaIndex > 0) {
      setCurrentAreaIndex(currentAreaIndex - 1);
      setStudentSentence('');
      setModelVisible(false);
    }
  };

  const handleRevealModel = () => {
    setModelVisible(true);
  };

  if (step === 'intro') {
    return (
      <Card title="The 'Magic Sentence' Workshop">
        <div className="p-4 space-y-4 text-gray-700 dark:text-gray-300">
            <p className="text-lg">Strong analysis starts with a strong topic sentence. The "Magic Sentence" is a formula to help you write powerful, analytical topic sentences.</p>
            <div className="p-4 bg-blue-50 dark:bg-gray-700 border border-blue-200 dark:border-gray-600 rounded-lg">
                <h4 className="font-bold text-blue-800 dark:text-blue-200">The Recipe:</h4>
                <p className="mt-2 font-mono text-sm sm:text-base">
                    <span className="font-semibold text-purple-600 dark:text-purple-300">Writer</span> + 
                    <span className="font-semibold text-green-600 dark:text-green-300"> Verb</span> + 
                    <span className="font-semibold text-red-600 dark:text-red-300"> Technique</span> + 
                    <span className="font-semibold text-yellow-600 dark:text-yellow-400"> Purpose Verb</span> + 
                    <span className="font-semibold text-indigo-600 dark:text-indigo-300"> Rich Idea</span>
                </p>
            </div>
            <div className="p-4 border-l-4 border-gray-300 bg-gray-50 dark:border-gray-500 dark:bg-gray-800">
                <p className="italic leading-relaxed text-gray-900 dark:text-white">
                    "Arthur Miller [<span className="font-semibold text-purple-600 dark:text-purple-300">Writer</span>] utilizes [<span className="font-semibold text-green-600 dark:text-green-300">Verb</span>] symbolic stage directions [<span className="font-semibold text-red-600 dark:text-red-300">Technique</span>] to reveal [<span className="font-semibold text-yellow-600 dark:text-yellow-400">Purpose Verb</span>] how the Loman family's 'fragile-seeming home' is being crushed by the 'towering, angular shapes' of a hostile, modern society [<span className="font-semibold text-indigo-600 dark:text-indigo-300">Rich Idea</span>]."
                </p>
            </div>
            <p>In this activity, you'll practice writing your own Magic Sentences for different focus areas of the play.</p>
            <div className="text-center pt-4">
                <button onClick={() => setStep('activity')} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Let's Begin</button>
            </div>
        </div>
      </Card>
    );
  }

  const hasWrittenEnough = studentSentence.trim().length > 20;

  const chatbotContext = `
    Focus Area: ${currentArea.title}
    Techniques: ${currentArea.techniques.join(', ')}
    Text Evidence:
    ${currentArea.textEvidence.map(q => `- "${q}"`).join('\n')}
    Model Sentence Example(s):
    ${currentArea.modelSentences.map(s => `- "${s}"`).join('\n')}
  `;

  return (
    <>
        <Card title={currentArea.title}>
            <div className="p-4 space-y-6">
                <details className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border dark:border-gray-600 mb-4">
                    <summary className="font-semibold text-gray-700 dark:text-gray-200 cursor-pointer">Show Formula & Example</summary>
                    <div className="mt-3 space-y-3">
                        <div className="p-2 bg-blue-50 dark:bg-gray-800 border border-blue-200 dark:border-gray-600 rounded-lg">
                            <h4 className="font-bold text-blue-800 dark:text-blue-200">The Recipe:</h4>
                            <p className="mt-1 font-mono text-xs sm:text-sm">
                                <span className="font-semibold text-purple-600 dark:text-purple-300">Writer</span> + 
                                <span className="font-semibold text-green-600 dark:text-green-300"> Verb</span> + 
                                <span className="font-semibold text-red-600 dark:text-red-300"> Technique</span> + 
                                <span className="font-semibold text-yellow-600 dark:text-yellow-400"> Purpose Verb</span> + 
                                <span className="font-semibold text-indigo-600 dark:text-indigo-300"> Rich Idea</span>
                            </p>
                        </div>
                        <div className="p-2 border-l-4 border-gray-300 bg-gray-100 dark:border-gray-500 dark:bg-gray-800">
                            <p className="italic leading-relaxed text-gray-900 dark:text-white text-xs sm:text-sm">
                                "Arthur Miller [<span className="font-semibold text-purple-600 dark:text-purple-300">Writer</span>] utilizes [<span className="font-semibold text-green-600 dark:text-green-300">Verb</span>] symbolic stage directions [<span className="font-semibold text-red-600 dark:text-red-300">Technique</span>] to reveal [<span className="font-semibold text-yellow-600 dark:text-yellow-400">Purpose Verb</span>] how the Loman family's 'fragile-seeming home' is being crushed by the 'towering, angular shapes' of a hostile, modern society [<span className="font-semibold text-indigo-600 dark:text-indigo-300">Rich Idea</span>]."
                            </p>
                        </div>
                    </div>
                </details>

                <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">Focus Techniques:</h4>
                    <p className="text-gray-600 dark:text-gray-300">{currentArea.techniques.join(', ')}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">Text Evidence:</h4>
                    <ul className="list-disc list-inside space-y-2 mt-2">
                        {currentArea.textEvidence.map((quote, index) => (
                            <li key={index} className="text-gray-700 dark:text-gray-300 italic">"{quote}"</li>
                        ))}
                    </ul>
                </div>
                <hr className="border-gray-200 dark:border-gray-600" />
                
                <details className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border dark:border-gray-600">
                    <summary className="font-semibold text-gray-700 dark:text-gray-200 cursor-pointer">Need some help? Click for a list of helpful verbs.</summary>
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <h5 className="font-bold text-green-700 dark:text-green-300">Verbs for Analysis</h5>
                            <p className="text-gray-600 dark:text-gray-300">employs, uses, utilizes, juxtaposes, contrasts, depicts, portrays, illustrates, emphasizes, highlights</p>
                        </div>
                        <div>
                            <h5 className="font-bold text-yellow-700 dark:text-yellow-400">Verbs for Purpose/Intention</h5>
                            <p className="text-gray-600 dark:text-gray-300">to reveal, to suggest, to critique, to expose, to challenge, to explore, to question, to demonstrate, to convey</p>
                        </div>
                    </div>
                </details>

                <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Your Magic Sentence:</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Based on the evidence and techniques, write your own analytical sentence below. Once you've written your sentence, you can compare it to a model.</p>
                    <textarea
                        value={studentSentence}
                        onChange={(e) => setStudentSentence(e.target.value)}
                        className="w-full h-24 p-3 border rounded-md bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="e.g., Arthur Miller uses [Technique] to show [Idea]..."
                        aria-label="Your magic sentence"
                    />
                </div>

                {!isModelVisible && (
                    <div className="text-center">
                        <button onClick={handleRevealModel} disabled={!hasWrittenEnough} className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                            Compare with Model Sentence
                        </button>
                        {!hasWrittenEnough && <p className="text-xs text-gray-500 mt-1">Please write a sentence (at least 20 characters) to enable comparison.</p>}
                    </div>
                )}

                {isModelVisible && (
                    <div className="p-4 rounded-md bg-green-50 dark:bg-gray-700 border border-green-200 dark:border-gray-600 space-y-3">
                        <h4 className="font-bold text-green-800 dark:text-green-200">Model Sentence(s):</h4>
                        {currentArea.modelSentences.map((sentence, index) => (
                            <p key={index} className="text-gray-800 dark:text-gray-300 italic">"{sentence}"</p>
                        ))}
                        <p className="text-sm text-gray-600 dark:text-gray-400 pt-2">Your sentence doesn't have to match exactly! The goal is to practice the structure and analytical thinking.</p>
                    </div>
                )}

                <div className="flex justify-between items-center pt-4">
                    <button onClick={handlePrevArea} disabled={currentAreaIndex === 0} className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:bg-gray-300 dark:disabled:bg-gray-600">
                        Back
                    </button>
                    
                    {isLastArea ? (
                        <button onClick={onComplete} disabled={!isModelVisible} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400">
                            Finish Workshop
                        </button>
                    ) : (
                        <button onClick={handleNextArea} disabled={!isModelVisible} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400">
                            Next Focus Area
                        </button>
                    )}
                </div>
                <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                    Focus Area {currentAreaIndex + 1} of {focusAreas.length}
                </div>
            </div>
        </Card>
        <Chatbot context={chatbotContext} />
    </>
  );
};

export default MagicSentenceActivity;