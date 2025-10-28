
import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">{title}</h3>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Card;
