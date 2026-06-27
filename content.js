document.addEventListener('keydown', function(e) {
    // Only fire if ENTER is pressed, and SHIFT is NOT held down
    if (e.key === 'Enter' && !e.shiftKey) {
        const activeElem = document.activeElement;
        
        if (activeElem && (activeElem.tagName === 'TEXTAREA' || activeElem.tagName === 'INPUT' || activeElem.isContentEditable)) {
            // Freeze Gemini's instant text submission so we can format it
            e.preventDefault();
            e.stopPropagation();
            
            // Format current date: YYYY-MM-DD HH:MM
            const now = new Date();
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            
            const timeString = `${year}-${month}-${day} ${hours}:${minutes}`;
            
            if (activeElem.isContentEditable) {
                // Force a structural paragraph break (New Line)
                document.execCommand('insertParagraph', false);
                // Inject the timestamp on that brand new line
                document.execCommand('insertText', false, timeString);
            } else {
                // Fallback for standard text inputs
                const start = activeElem.selectionStart;
                const end = activeElem.selectionEnd;
                const text = activeElem.value;
                activeElem.value = text.substring(0, start) + `\n${timeString}` + text.substring(end);
            }
            
            // Wait 50 milliseconds for the layout engine to settle, then click Send
            setTimeout(() => {
                // Target the exact send button container layout Gemini uses
                const sendButton = document.querySelector('button[aria-label*="Send message"], mat-button, button[disabled="false"]');
                if (sendButton) {
                    sendButton.click();
                } else {
                    const form = activeElem.closest('form');
                    if (form) form.requestSubmit();
                }
            }, 50);
        }
    }
}, true); // Intercept the keypress event before the page acts on it