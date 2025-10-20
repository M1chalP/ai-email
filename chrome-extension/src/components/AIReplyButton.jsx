import React, { useState } from 'react';


const AIReplyButton = ({ onGenerate }) => {
  const [showPrompt, setShowPrompt] = useState(false);

  const [customPrompt, setCustomPrompt] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);

  const handleButtonClick = () => {
    setShowPrompt(true);
  };

  const handleCancel = () => {
    setShowPrompt(false);
    setCustomPrompt('');
  };

  const handleGenerate = async () => {
    setIsGenerating(true);

    try {
      await onGenerate(customPrompt);

      setShowPrompt(false);
      setCustomPrompt('');
    } catch (error) {
      console.error('[AI Reply] Error generating reply:', error);
      // Don't hide the prompt on error so user can try again
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isGenerating) {
      handleGenerate();
    }
  };

  return (
    <div className="inline-flex flex-col gap-3">
      <button
        onClick={handleButtonClick}
        className="inline-flex items-center justify-center px-6 py-2
                   text-sm font-medium text-google-blue-500
                   bg-google-blue-50 border border-google-blue-100
                   rounded hover:bg-google-blue-100
                   focus:outline-none focus:ring-2 focus:ring-google-blue-500 focus:ring-offset-2
                   transition-all duration-200 shadow-sm hover:shadow-md"
        disabled={showPrompt}
      >
        <span className="mr-2">✨</span>
        AI Reply
      </button>

      {showPrompt && (
        <div className="flex flex-col gap-3 p-4 bg-gray-50 border border-gray-200
                        rounded-lg shadow-md ai-fade-in">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder='What would you like to say? (e.g., "tell him I agree")'
            className="w-full px-3 py-2 text-sm border-2 border-gray-300 rounded-md
                       focus:outline-none focus:border-google-blue-500 focus:ring-2
                       focus:ring-google-blue-100 transition-colors duration-200
                       placeholder-gray-400 placeholder-italic"
            autoFocus
            disabled={isGenerating}
          />

          <div className="flex gap-2 justify-end">
            <button
              onClick={handleCancel}
              disabled={isGenerating}
              className="px-4 py-2 text-sm font-medium text-gray-700
                         bg-white border border-gray-300 rounded-md
                         hover:bg-gray-50 focus:outline-none focus:ring-2
                         focus:ring-gray-400 focus:ring-offset-2
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-colors duration-200"
            >
              Cancel
            </button>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="px-4 py-2 text-sm font-medium text-white
                         bg-google-blue-500 border border-transparent rounded-md
                         hover:bg-google-blue-600 focus:outline-none focus:ring-2
                         focus:ring-google-blue-500 focus:ring-offset-2
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-colors duration-200 shadow-sm hover:shadow"
            >
              {isGenerating ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                       xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10"
                            stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </span>
              ) : (
                'Generate'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIReplyButton;
