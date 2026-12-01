/*
Copyright © 2026 🦊 helloyanis

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/

// Override the fetch function, so if the request body includes the JSON variables.viewAdultContent to false, we can change it to true
(function() {
    const originalFetch = window.fetch;
    window.fetch = async function(...args) {
        const [resource, config] = args;
        if (config && config.body) {
            try {
                const body = JSON.parse(config.body);
                if (body.variables && body.variables.viewAdultContent === false) {
                    body.variables.viewAdultContent = true;
                }
                if (body?.variables?.filter?.adultContent?.[0]?.value === false) {
                    delete body.variables.filter.adultContent;
                }
                config.body = JSON.stringify(body);
            } catch (error) {
                console.error("Error parsing request body:", error);
            }
        }
        return originalFetch.apply(this, args);
    };
})();