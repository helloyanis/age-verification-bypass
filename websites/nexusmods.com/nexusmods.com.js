/*
Copyright © 2026 🦊 helloyanis

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/

console.log("Nexusmods bypass script is running");

loadableContentScripts.push({
    id: "nexusmods-contentScript",
    css: ["websites/nexusmods.com/content-script.css"],
    js: ["websites/nexusmods.com/content-script.js"],
    cssOrigin: "user",
    matches: ["*://*.nexusmods.com/*"],
    runAt: "document_idle"
});

browser.webRequest.onCompleted.addListener(
    async function (details) {
        if(details.tabId === -1) return; // Ignore requests not associated with a tab
        console.log("Request intercepted:", details.url);
        setMostRecentSite("nexusmods", details.tabId)

    },
    { urls: ["*://*.nexusmods.com/*", "*://*.nexusmods.com/*?*"], types: ["main_frame", "sub_frame"]}
);