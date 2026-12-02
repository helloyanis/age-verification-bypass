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

// Add button clicks listeners to the notification buttons
if(browser.notifications){ // Check if the notifications API is available
    browser.notifications.onClicked.addListener(async (notificationId) => {
        if (notificationId === "nexusmods-bypass-notification") {
            browser.tabs.create({url: "https://www.torproject.org/download/"})
        }
    });
}

browser.webRequest.onBeforeRequest.addListener(
    async function (details) {
        if(details.tabId === -1) return; // Ignore requests not associated with a tab
        console.log("Request intercepted:", details.url);
        setMostRecentSite("nexusmods", details.tabId)
        const filter = browser.webRequest.filterResponseData(details.requestId);

        let decoder = new TextDecoder("utf-8");
        let encoder = new TextEncoder();

        let response = '';
        filter.ondata = event => {
            response += decoder.decode(event.data, { stream: true });
        };

        filter.onstop = async () => {
            // Loog for .info-content containing the "Age Verification" text and if it exists show a notification to the user
            // Parse the response as HTML and check if it contains the age verification modal
            const parser = new DOMParser();
            const doc = parser.parseFromString(response, "text/html");
            const unBypassableBlock = doc.querySelector(".info-content:has(a[href='https://next.nexusmods.com/settings/content-blocking?verify=true'])");
            if (unBypassableBlock) {
                // Not actually a bypass, but a notification to let people know they can use tor to bypass it because it's just a geographical ip block

            const hasPermission = await browser.permissions.contains({
                permissions: ["notifications"]
            });

            if (hasPermission) {
                const notificationId = "nexusmods-bypass-notification";
                const notificationOptions = {
                    type: "basic",
                    title: "You can bypass this age verification",
                    message: "This blocked is IP-based, and cannot be bypassed by the extension. You can use the Tor browser to bypass the age verification on this site. Click this notification to download Tor.",
                    contextMessage: "This notification was shown by the Age Verification Bypass extension. To disable them, click the extension icon and uncheck the 'Show notification when a bypass is known for a site you visit' option.",
                };

                await browser.notifications.create(notificationId, notificationOptions);
            }
                }

            filter.write(encoder.encode(response));
            filter.close();
            }

    },
    { urls: ["*://*.nexusmods.com/*", "*://*.nexusmods.com/*?*"], types: ["main_frame", "sub_frame"] }, ["blocking"]
);

browser.webRequest.onBeforeRequest.addListener(
    async function (details) {
        console.log("Request intercepted:", details.url);

        const filter = browser.webRequest.filterResponseData(details.requestId);

        let decoder = new TextDecoder("utf-8");
        let encoder = new TextEncoder();

        let response = '';
        filter.ondata = event => {
            response += decoder.decode(event.data, { stream: true });
        };


        filter.onstop = async () => {
            try {
                setMostRecentSite("nexusmods", details.tabId)
                const blurSetting = await browser.storage.local.get('nexusmods').then((result) => result['nexusmods']);
                if(blurSetting == "off"){
                    filter.write(encoder.encode(response)); // Send back original response
                    filter.close()
                    return
                }
                let jsonData = JSON.parse(response);
                jsonData.user.ageVerified = true;
                console.log("Modified JSON data:", jsonData);
                filter.write(encoder.encode(JSON.stringify(jsonData)));
                filter.close()
            } catch (error) {
                console.error("Error parsing JSON:", error);
                filter.write(encoder.encode(response));
                filter.close();
            }
        }

    },
    { urls: ["*://*.nexusmods.com/api/auth/session"] },
    ["blocking"]
);