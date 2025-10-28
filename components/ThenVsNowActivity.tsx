
import React, { useState } from 'react';
import { ThenVsNowItem } from '../types';

interface ThenVsNowActivityProps {
  items: ThenVsNowItem[];
  onComplete: () => void;
}

const ThenVsNowActivity: React.FC<ThenVsNowActivityProps> = ({ items, onComplete }) => {
  const [unclassifiedItems, setUnclassifiedItems] = useState(items);
  const [thenItems, setThenItems] = useState<ThenVsNowItem[]>([]);
  const [nowItems, setNowItems] = useState<ThenVsNowItem[]>([]);

  const moveToThen = (item: ThenVsNowItem) => {
    setUnclassifiedItems(unclassifiedItems.filter(i => i.id !== item.id));
    setThenItems([...thenItems, item]);
  };

  const moveToNow = (item: ThenVsNowItem) => {
    setUnclassifiedItems(unclassifiedItems.filter(i => i.id !== item.id));
    setNowItems([...nowItems, item]);
  };
  
  const isComplete = unclassifiedItems.length === 0;

  return (
    <div className="p-4">
      <p className="mb-4 text-center text-gray-600 dark:text-gray-300">
        Sort these concepts. Do they relate more to the world of the play ('Then') or today's world ('Now')?
      </p>
      
      {unclassifiedItems.length > 0 && (
        <div className="mb-8 text-center">
            <h3 className="font-semibold text-lg mb-2">Click to sort:</h3>
            <div className="flex flex-wrap justify-center gap-4">
                {unclassifiedItems.map(item => (
                    <div key={item.id} className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg shadow">
                        <p className="font-medium mb-3">{item.text}</p>
                        <div className="flex justify-center gap-2">
                            <button onClick={() => moveToThen(item)} className="px-3 py-1 text-sm bg-orange-500 text-white rounded hover:bg-orange-600">Then</button>
                            <button onClick={() => moveToNow(item)} className="px-3 py-1 text-sm bg-teal-500 text-white rounded hover:bg-teal-600">Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        <div className="border border-orange-500 rounded-lg p-4">
          <h3 className="text-xl font-bold text-center text-orange-600 dark:text-orange-400 mb-3">THEN (1940s)</h3>
          <ul className="space-y-2">
            {thenItems.map(item => (
              <li key={item.id} className="p-2 bg-orange-100 dark:bg-orange-900 rounded">{item.text}</li>
            ))}
          </ul>
        </div>
        <div className="border border-teal-500 rounded-lg p-4">
          <h3 className="text-xl font-bold text-center text-teal-600 dark:text-teal-400 mb-3">NOW</h3>
          <ul className="space-y-2">
            {nowItems.map(item => (
              <li key={item.id} className="p-2 bg-teal-100 dark:bg-teal-900 rounded">{item.text}</li>
            ))}
          </ul>
        </div>
      </div>
      
      {isComplete && (
        <div className="text-center pt-6">
            <p className="mb-4 font-semibold text-green-600">Great job sorting!</p>
            <button onClick={onComplete} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Continue
            </button>
        </div>
      )}
    </div>
  );
};

export default ThenVsNowActivity;
