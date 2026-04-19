/**
 * Educational Stored XSS Demonstration
 * 
 * This script handles frontend logic for storing and displaying comments.
 * It intentionally contains a vulnerable implementation of innerHTML to demonstrate
 * Stored Cross-Site Scripting (XSS), alongside a secure textContent alternative.
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const commentInput = document.getElementById('comment-input');
    const postBtn = document.getElementById('post-btn');
    const clearBtn = document.getElementById('clear-btn');
    const commentsList = document.getElementById('comments-list');
    const commentCount = document.getElementById('comment-count');
    const securityToggle = document.getElementById('security-toggle');
    const modeText = document.getElementById('mode-text');

    // State Variables
    let isSecureMode = false;
    
    // Load existing comments from localStorage (simulating a database)
    // LocalStorage makes this a "Stored" XSS because the payload persists across page unloads
    let storedComments = JSON.parse(localStorage.getItem('xss_demo_comments')) || [
        "This is an initial safe comment. Try adding an XSS payload!"
    ];

    /**
     * Renders all comments to the DOM.
     * This function demonstrates both the VULNERABLE and SECURE ways of rendering user input.
     */
    function renderComments() {
        // Clear current UI
        commentsList.innerHTML = '';
        commentCount.textContent = storedComments.length;

        storedComments.forEach((comment, index) => {
            const commentBubble = document.createElement('div');
            commentBubble.className = 'comment-bubble';

            if (isSecureMode) {
                /*
                 * 🔒 SECURE MODE: Using textContent
                 * textContent safely translates any markup into raw text format.
                 * Even if it receives <script>alert(1)</script>, it renders it visually
                 * as strings on the screen, preventing browser execution.
                 */
                commentBubble.textContent = comment;
            } else {
                /*
                 * 🧨 VULNERABLE MODE: Using innerHTML
                 * innerHTML evaluates string inputs into active DOM nodes. 
                 * This means any malicious script embedded in the comment (like <img onerror="">)
                 * is fully respected and executed by the browser engine natively.
                 * 
                 * Note: Modern browsers intentionally disable <script> tags added specifically 
                 * through innerHTML. However, XSS payloads using event handlers (like onerror, onload)
                 * on elements like <img> or <iframe> execute flawlessly.
                 */
                commentBubble.innerHTML = comment;
            }

            commentsList.appendChild(commentBubble);
        });
    }

    /**
     * Event Listeners
     */

    // Toggle between Secure and Vulnerable modes
    securityToggle.addEventListener('change', (e) => {
        isSecureMode = e.target.checked;
        
        if (isSecureMode) {
            modeText.textContent = "Secure Mode (textContent)";
            modeText.className = "status-text safe";
        } else {
            modeText.textContent = "Vulnerable Mode (innerHTML)";
            modeText.className = "status-text unsafe";
        }

        // Re-render comments to reflect the new security posture
        renderComments();
    });

    // Handle Comment Submission
    postBtn.addEventListener('click', () => {
        const text = commentInput.value.trim();
        if (text) {
            // Save to "database" (localStorage)
            storedComments.push(text);
            localStorage.setItem('xss_demo_comments', JSON.stringify(storedComments));
            
            // Clear input and update UI
            commentInput.value = '';
            renderComments();
        }
    });

    // Clear all "database" records to reset the demo
    clearBtn.addEventListener('click', () => {
        storedComments = [];
        localStorage.removeItem('xss_demo_comments');
        renderComments();
    });

    // Initial Render
    renderComments();
});
