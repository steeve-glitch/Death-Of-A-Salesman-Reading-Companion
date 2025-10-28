import React from 'react';
import StudentApp from './StudentApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="text-center mb-8">
             <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                Death of a Salesman: An Interactive Study Guide
            </h1>
        </div>
        <StudentApp />
      </main>
    </div>
  );
};

export default App;
