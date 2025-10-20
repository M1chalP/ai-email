const API_URL = 'http://localhost:8080/api/replies/generate';

export async function generateReply(emailContent, customPrompt = '') {
  try {
    const requestBody = {
      emailContent: emailContent,
      customPrompt: customPrompt
    };

    console.log('[AI Reply API] Sending request:', { emailContent: emailContent.substring(0, 100), customPrompt });

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.errorMessage || 'Unknown error');
    }

    console.log('[AI Reply API] Success:', data.reply.substring(0, 100));

    return data.reply;
  } catch (error) {
    console.error('[AI Reply API] Error:', error);
    throw error;
  }
}

export function extractEmailContent() {
  try {
    const emailElements = document.querySelectorAll('[role="listitem"]');

    if (emailElements.length === 0) {
      console.error('[AI Reply] No email elements found');
      return null;
    }

    const lastEmail = emailElements[emailElements.length - 1];

    const emailContent = lastEmail.innerText;

    console.log('[AI Reply] Extracted email content:', emailContent.substring(0, 100) + '...');

    return emailContent;
  } catch (error) {
    console.error('[AI Reply] Error extracting email content:', error);
    return null;
  }
}

export function insertReplyIntoGmail(reply) {
  try {
    const composeBox = document.querySelector('[role="textbox"][aria-label*="Message"]');

    if (!composeBox) {
      console.error('[AI Reply] Could not find compose box');
      return false;
    }

    composeBox.innerText = reply;

    const inputEvent = new Event('input', { bubbles: true });
    composeBox.dispatchEvent(inputEvent);

    console.log('[AI Reply] Reply inserted into compose box');

    return true;
  } catch (error) {
    console.error('[AI Reply] Error inserting reply:', error);
    return false;
  }
}
