/*
Copyright © 2026 🦊 helloyanis

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
// Docs at https://agechecker.net/account/install/custom/client

console.log("agechecker.net bypass script is running");
browser.webRequest.onBeforeRequest.addListener(
  function (details) {
    console.log("Request intercepted:", details.url);

    const filter = browser.webRequest.filterResponseData(details.requestId);

    let decoder = new TextDecoder("utf-8");
    let encoder = new TextEncoder();

    let response = '';
    filter.ondata = event => {
        response += decoder.decode(event.data, { stream: true });
    };

    filter.onstop = async () => {
      browser.storage.local.get('agechecker').then((result) => {
        const agecheckerSetting = result['agechecker'];
          // Save the most recently loaded site, to help with opening the popup page at the right site.
          browser.storage.local.set({ ["mostRecentSite"]: "agechecker" });
          // Also set the badge to "OK"
          agecheckerSetting === "off" ? browser.action.setBadgeText({ text: "OFF", tabId: details.tabId }) : browser.action.setBadgeText({ text: "OK", tabId: details.tabId });
      
        if (agecheckerSetting == "off" || agecheckerSetting == "showPopup"){
          filter.write(encoder.encode(response)); // Send back original response
          filter.close()
        }
        else {
          // Replace the original age verif popup with this one
          const modifiedResponse = encoder.encode(`(function (w) {
  const config = w.AgeCheckerConfig || {};

  function complete() {

    // fire status changed event
    if (typeof config.onstatuschanged === 'function') {
      config.onstatuschanged({"uuid": crypto.randomUUID(), "status": "accepted"}); // Simulate user accepted
    }
    // Redirect takes priority
    if (config.redirect_url) {
      w.location.href = config.redirect_url;
      return;
    }

    // Otherwise trigger onClose then onclosed callback
    if (typeof config.onclose === 'function') {
      config.onclose(); // Simulate user accepted
    }
    if (typeof config.onclosed === 'function') {
      config.onclosed(); // Simulate popup finished closing animation
    }
  }

  // Expose API expected by the loader
  w.AgeCheckerAPI = {
    show: function () {
      complete();
    },

    close: function () {
      complete();
    }
  };

  // Notify loader that the script is ready
  if (typeof config.onready === 'function') {
    config.onready();
  }

  // Autoload if the config is set to do so (autoload is absent or set to true)
  if (config.autoload === undefined || config.autoload === true) {
    complete();
  }
})(window);`);
          filter.write(modifiedResponse);
          filter.close()
        }
      })
      }

    },
      { urls: ["https://cdn.agechecker.net/static/popup/v1/popup.js"] },
      ["blocking"]
);

browser.webRequest.onBeforeRequest.addListener(
  function (details) {
    console.log("Request intercepted:", details.url);

    const filter = browser.webRequest.filterResponseData(details.requestId);

    let decoder = new TextDecoder("utf-8");
    let encoder = new TextEncoder();

    let response = '';
    filter.ondata = event => {
        response += decoder.decode(event.data, { stream: true });
    };

    filter.onstop = async () => {
      browser.storage.local.get('agechecker').then((result) => {
        const agecheckerSetting = result['agechecker'];
          // Save the most recently loaded site, to help with opening the popup page at the right site.
          browser.storage.local.set({ ["mostRecentSite"]: "agechecker" });
          // Also set the badge to "OK"
          agecheckerSetting === "off" ? browser.action.setBadgeText({ text: "OFF", tabId: details.tabId }) : browser.action.setBadgeText({ text: "OK", tabId: details.tabId });
          if(agecheckerSetting === "off") {
            filter.write(encoder.encode(response)); // Send back original response
            filter.close()
          } else {
          // Creation of user in agechecker API, respond with "accepted"
          // https://agechecker.net/account/install/custom/server
          const modifiedResponse = encoder.encode(`{"uuid": "${crypto.randomUUID()}", "status": "accepted"}`);
          filter.write(modifiedResponse);
          filter.close()
          }

      })
    }

  },
  { urls: ["https://api.agechecker.net/v1/create", "https://sa.agechecker.net/ac_create", "https://api.agechecker.net/v1/status/*"] },
  ["blocking"]
);