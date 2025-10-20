import React from 'react';
import { createRoot } from 'react-dom/client';
import AIReplyButton from './components/AIReplyButton.jsx';
import { generateReply, extractEmailContent, insertReplyIntoGmail } from './utils/api.js';
import './styles.css';

console.log('[AI Email Reply] React extension loaded');

function injectReactButton() {
  if (document.getElementById('ai-reply-container')) {
    return; // Already injected, don't do it again
  }

  const sendButton = document.querySelector('[role="button"][data-tooltip*="Send"]');

  if (!sendButton) {
    // Send button not found yet, Gmail might still be loading
    return;
  }

  const buttonContainer = sendButton.parentElement;

  if (!buttonContainer) {
    return;
  }

  console.log('[AI Email Reply] Injecting React button...');

  const reactContainer = document.createElement('div');
  reactContainer.id = 'ai-reply-container';
  reactContainer.style.display = 'inline-block';
  reactContainer.style.marginRight = '8px';

  buttonContainer.insertBefore(reactContainer, sendButton);

  const handleGenerate = async (customPrompt) => {
    try {
      const emailContent = extractEmailContent();

      if (!emailContent) {
        alert('Could not find email content. Please make sure you are replying to an email.');
        throw new Error('No email content found');
      }

      const reply = await generateReply(emailContent, customPrompt);

      const success = insertReplyIntoGmail(reply);

      if (!success) {
        alert('Could not insert reply into Gmail. Please try again.');
        throw new Error('Failed to insert reply');
      }

      console.log('[AI Email Reply] Reply generated and inserted successfully!');
    } catch (error) {
      console.error('[AI Email Reply] Error:', error);
      // Re-throw so the component knows there was an error
      throw error;
    }
  };

  const root = createRoot(reactContainer);
  root.render(<AIReplyButton onGenerate={handleGenerate} />);

  console.log('[AI Email Reply] React button injected successfully');
}

function init() {
  console.log('[AI Email Reply] Initializing React extension...');

  injectReactButton();

  // Set up a MutationObserver to watch for DOM changes
  // This will detect when Gmail opens a compose window
  const observer = new MutationObserver(() => {
    injectReactButton();
  });

  observer.observe(document.body, {
    childList: true,    // Watch for added/removed elements
    subtree: true       // Watch all descendants, not just direct children
  });

  console.log('[AI Email Reply] Initialization complete');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
