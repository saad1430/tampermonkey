// ==UserScript==
// @name         WhatsApp Web - Chat List Width Fix
// @namespace    http://github.com/saad1430/tampermonkey
// @version      1.0
// @description  Customizable WhatsApp Web chat list width.
// @author       Saad1430
// @match        https://web.whatsapp.com/*
// @run-at       document-start
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

(function () {
    'use strict';

    const STORAGE_KEY = 'maxWidth';
    const DEFAULT_WIDTH = 35;

    let MAX_WIDTH_ = GM_getValue(STORAGE_KEY, DEFAULT_WIDTH);

    // Generate CSS using the saved width
    function buildCSS() {
        return `
            @media screen and (max-width: 900px) {
                div:has(> #side),
                [data-testid="drawer-left"] {
                    max-width: ${MAX_WIDTH_}% !important;
                    flex: 0 0 ${MAX_WIDTH_}% !important;
                }
            }
        `;
    }

    // Inject CSS
    const styleElement = GM_addStyle(buildCSS());

    // Update width and persist it
    function setWidth() {
        const input = prompt(
            'Enter sidebar width (20-55):',
            MAX_WIDTH_
        );

        if (input === null) return;

        const width = Number(input);

        if (!Number.isFinite(width) || width < 20 || width > 55) {
            alert('Invalid width! Please enter a number between 20 and 55.');
            return;
        }

        MAX_WIDTH_ = width;

        GM_setValue(STORAGE_KEY, MAX_WIDTH_);

        // Apply changes immediately
        styleElement.textContent = buildCSS();

        alert(`Sidebar width updated to ${MAX_WIDTH_}%`);
    }

    // Register Tampermonkey menu command
    GM_registerMenuCommand(
        `Set Sidebar Width (${MAX_WIDTH_}%)`,
        setWidth
    );

    console.log(`[WA Width Fix] Loaded with ${MAX_WIDTH_}% width.`);
})();
