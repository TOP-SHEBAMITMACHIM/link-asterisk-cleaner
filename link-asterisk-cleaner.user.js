// ==UserScript==
// @name         מנקה כוכביות מקישורים
// @namespace    https://github.com/TOP-SHEBAMITMACHIM/link-asterisk-cleaner
// @version      2.2
// @description  מסיר כוכביות מקישורים בעת לחיצה ופותח את הקישור התקין.
// @match        *://*/*
// @run-at       document-start
// @grant        none
// @homepageURL  https://github.com/TOP-SHEBAMITMACHIM/link-asterisk-cleaner
// @updateURL    https://raw.githubusercontent.com/TOP-SHEBAMITMACHIM/link-asterisk-cleaner/main/link-asterisk-cleaner.user.js
// @downloadURL  https://raw.githubusercontent.com/TOP-SHEBAMITMACHIM/link-asterisk-cleaner/main/link-asterisk-cleaner.user.js
// ==/UserScript==

(function() {
'use strict';

// כוכבית רגילה, או כוכבית בקידוד URL (כרום ממיר כוכבית בדומיין ל-%2A)
const ASTERISKS = /\*|%2A/gi;

function getCleanUrl(link) {
    // הערך המקורי מה-HTML, לפני שהדפדפן משלים אותו לכתובת מלאה.
    // כך מתוקן גם קישור שהכוכביות מופיעות בו לפני ה-https
    const rawUrl = link.getAttribute('href');
    if (!rawUrl) return null;

    const strippedUrl = rawUrl.replace(ASTERISKS, '');
    if (strippedUrl === rawUrl) return null; // אין כוכביות

    try {
        const url = new URL(strippedUrl.trim(), document.baseURI);
        // לא נוגעים בקישורים כמו javascript: או mailto:
        return /^https?:$/.test(url.protocol) ? url.href : null;
    } catch {
        return null;
    }
}

document.addEventListener('click', function(event) {
    // מציאת הקישור הקרוב ביותר ללחיצה
    const link = event.target.closest('a');
    const cleanUrl = link && getCleanUrl(link);
    if (!cleanUrl) return;

    event.preventDefault(); // עוצר את הפתיחה השגויה
    event.stopImmediatePropagation(); // מונע מהאתר לפתוח בעצמו את הקישור השגוי

    // פתיחה בדף חדש
    window.open(cleanUrl, '_blank');
}, true); // true כדי לתפוס את הלחיצה לפני שהאתר מטפל בה

})();
