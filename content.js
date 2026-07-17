document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        const activeElem = document.activeElement;
        
        if (activeElem && (activeElem.tagName === 'TEXTAREA' || activeElem.tagName === 'INPUT' || activeElem.isContentEditable)) {
            e.preventDefault();
            e.stopPropagation();
            
            const now = new Date();
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            
            const timeString = `[SYSTEM INSTRUCTION: The current date and time is ${year}-${month}-${day} ${hours}:${minutes}. You MUST use this exact time for context.]`;
            
            if (activeElem.isContentEditable) {
                // Directly append a new paragraph block to the end of the element
                const p = document.createElement('p');
                p.textContent = timeString;
                activeElem.appendChild(p);
            } else {
                activeElem.value = activeElem.value + `\n${timeString}`;
            }

            // Force Gemini to recognize the text update
            activeElem.dispatchEvent(new Event('input', { bubbles: true }));
            
            setTimeout(() => {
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
}, true);
