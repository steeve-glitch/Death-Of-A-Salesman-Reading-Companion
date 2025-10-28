import React from 'react';

interface NavigationProps {
    onPrev: () => void;
    onNext: () => void;
    isPrevDisabled: boolean;
    isNextDisabled: boolean;
    currentIndex: number;
    totalPages: number;
    completionStatus: boolean[];
}

const Navigation: React.FC<NavigationProps> = ({ 
    onPrev, 
    onNext, 
    isPrevDisabled, 
    isNextDisabled,
    currentIndex,
    totalPages,
    completionStatus
}) => {
    return (
        <div className="sticky bottom-0 w-full bg-gray-100 dark:bg-gray-900 py-4 mt-8 shadow-[0_-2px_10px_rgba(0,0,0,0.1)]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Progress Indicator */}
                <div className="mb-4">
                    <div className="flex items-center" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={totalPages}>
                        {Array.from({ length: totalPages }).map((_, index) => {
                            const isCompleted = completionStatus[index];
                            const isCurrent = index === currentIndex;
                            
                            let circleClasses = 'w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 z-10';
                            if (isCurrent) {
                                circleClasses += ' bg-white dark:bg-gray-700 ring-2 ring-blue-600';
                            } else if (isCompleted) {
                                circleClasses += ' bg-blue-600';
                            } else {
                                circleClasses += ' bg-gray-300 dark:bg-gray-600';
                            }

                            const lineClasses = `flex-1 h-1 transition-colors duration-300 ${isCompleted ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'}`;

                            return (
                                <React.Fragment key={index}>
                                    <div className="flex flex-col items-center">
                                        <div className={circleClasses}>
                                            {isCompleted && !isCurrent && (
                                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </div>
                                    </div>

                                    {index < totalPages - 1 && (
                                        <div className={lineClasses}></div>
                                    )}
                                </React.Fragment>
                            )
                        })}
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-between items-center">
                    <button
                        onClick={onPrev}
                        disabled={isPrevDisabled}
                        className="flex items-center px-6 py-3 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold rounded-lg shadow-md hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Previous Scene"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Previous
                    </button>
                    <button
                        onClick={onNext}
                        disabled={isNextDisabled}
                        className="flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Next Scene"
                    >
                        Next
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navigation;