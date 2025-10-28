import React, { useState } from 'react';
import { CHARACTERS } from '../constants';
import { Character } from '../types';
import CharacterModal from './CharacterModal';

interface CharacterMapProps {
  onComplete: () => void;
}

// A helper component for the character nodes to reduce repetition
const CharacterNode: React.FC<{ name: string; position: string; onClick: (name: string) => void }> = ({ name, position, onClick }) => (
  <div className={`absolute ${position} transform -translate-x-1/2 -translate-y-1/2`}>
    <button
      onClick={() => onClick(name)}
      className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-white dark:bg-gray-700 border-4 border-blue-500 flex items-center justify-center text-center font-bold text-blue-800 dark:text-blue-200 shadow-lg hover:bg-blue-100 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-105"
      aria-label={`View details for ${name}`}
    >
      {name}
    </button>
  </div>
);

// A helper for relationship lines and their labels
const RelationshipLine: React.FC<{ lineClass: string; label: string; labelClass: string }> = ({ lineClass, label, labelClass }) => (
  <>
    <div className={`absolute bg-gray-400 dark:bg-gray-500 ${lineClass}`} role="presentation"></div>
    <div className={`absolute text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-semibold p-1 bg-white dark:bg-gray-800 rounded ${labelClass}`} role="presentation">
      {label}
    </div>
  </>
);


const CharacterMap: React.FC<CharacterMapProps> = ({ onComplete }) => {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  const openModal = (characterName: string) => {
    const char = CHARACTERS.find(c => c.name === characterName);
    if (char) {
      setSelectedCharacter(char);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sm:p-8">
            <h2 className="text-3xl font-bold mb-4 text-center text-gray-800 dark:text-white">Character Map</h2>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-8 md:mb-12">Click on a character to learn more about them and their relationships.</p>
            
            <div className="relative h-[700px] sm:h-[750px] w-full max-w-4xl mx-auto">
                {/* Lines should be rendered before nodes for correct z-index */}
                
                {/* Top Tier to Middle Tier */}
                <RelationshipLine lineClass="w-[2px] h-[30%] left-1/2 top-[20%]" label="Brothers" labelClass="left-1/2 top-[35%] transform -translate-x-1/2 -translate-y-1/2" />

                {/* Middle Tier Relationships */}
                <RelationshipLine lineClass="h-[2px] w-[25%] left-[25%] top-1/2" label="Married" labelClass="left-[37.5%] top-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                <RelationshipLine lineClass="h-[2px] w-[25%] left-1/2 top-1/2" label="Neighbors" labelClass="left-[62.5%] top-1/2 transform -translate-x-1/2 -translate-y-1/2" />

                {/* Middle Tier to Bottom Tier */}
                <RelationshipLine lineClass="w-[2px] h-[30%] left-[25%] top-1/2" label="Mother / Son" labelClass="left-[25%] top-[65%] transform -translate-x-1/2 -translate-y-1/2" />
                <RelationshipLine lineClass="w-[2px] h-[30%] left-1/2 top-1/2" label="Father / Son" labelClass="left-1/2 top-[65%] transform -translate-x-1/2 -translate-y-1/2" />
                <RelationshipLine lineClass="w-[2px] h-[30%] left-[75%] top-1/2" label="Father / Son" labelClass="left-[75%] top-[65%] transform -translate-x-1/2 -translate-y-1/2" />
                
                {/* Bottom Tier Relationships */}
                <RelationshipLine lineClass="h-[2px] w-[25%] left-[25%] top-[80%]" label="Brothers" labelClass="left-[37.5%] top-[80%] transform -translate-x-1/2 -translate-y-1/2" />
                
                {/* Nodes - Organized by Tiers */}
                {/* Top Tier (Past/Influence) */}
                <CharacterNode name="Ben" position="top-[20%] left-1/2" onClick={openModal} />
                
                {/* Middle Tier (Parents' Generation) */}
                <CharacterNode name="Linda Loman" position="top-1/2 left-[25%]" onClick={openModal} />
                <CharacterNode name="Willy Loman" position="top-1/2 left-1/2" onClick={openModal} />
                <CharacterNode name="Charley" position="top-1/2 left-[75%]" onClick={openModal} />
                
                {/* Bottom Tier (Sons' Generation) */}
                <CharacterNode name="Biff Loman" position="top-[80%] left-[25%]" onClick={openModal} />
                <CharacterNode name="Happy Loman" position="top-[80%] left-1/2" onClick={openModal} />
                <CharacterNode name="Bernard" position="top-[80%] left-[75%]" onClick={openModal} />
            </div>

            <div className="text-center pt-8">
                <button onClick={onComplete} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Continue
                </button>
            </div>

            <CharacterModal character={selectedCharacter} onClose={() => setSelectedCharacter(null)} />
        </div>
    </div>
  );
};

export default CharacterMap;