// ==UserScript==
// @name         BGA Chat Filter Bypass
// @namespace    https://dx4.org/
// @version      2025-11-05
// @description  Replace spaces with U+2005 characters in BGA chat messages to bypass its braindead filter
// @author       elliotkendall@gmail.com
// @match        https://boardgamearena.com/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    document.addEventListener('keydown', (event) => {

      // 1. Check if the event happened on the element we care about
      if (!event.target.matches('textarea.chatinput')) {
        return; // If not, do nothing
      }

      // 2. If it WAS our textarea, run the replacement logic
      if (event.key === ' ') {
        event.preventDefault();

        const textarea = event.target;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const replacement = '\u2005'; // U+2005 character

        // Insert the replacement
        textarea.value = textarea.value.substring(0, start) +
                         replacement +
                         textarea.value.substring(end);

        // Move the cursor
        textarea.selectionStart = textarea.selectionEnd = start + replacement.length;
      }
    });
})();