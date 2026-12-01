/*
Copyright © 2026 🦊 helloyanis

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/

fetch("https://api.nexusmods.com/v2/graphql", {
    "credentials": "include",
    "headers": {
        "Accept": "*/*",
        "Content-Type": "application/json",
        "X-GraphQL-OperationName": "UpdatePreferences"
    },
    "referrer": "https://www.nexusmods.com/",
    "body": "{\"query\":\"\\n    mutation UpdatePreferences($adult: Boolean, $adultBlurImages: Boolean, $bubbleReply: Boolean, $comments: PreferencesCommentsEnum, $defaultMediaTab: PreferencesDefaultMediaTabEnum, $defaultModsTab: PreferencesDefaultModsTabEnum, $defaultOrder: PreferencesDefaultSortEnum, $defaultSearchType: PreferencesSearchTypeEnum, $defaultSearchView: PreferencesDefaultSearchViewEnum, $disableProfileActivity: Boolean, $displayLastActivity: Boolean, $dlLocation: PreferencesDlLocationEnum, $download: PreferencesDownloadMethodEnum, $imageShowcase: PreferencesImageShowcaseEnum, $defaultMediaTabTimeRange: PreferencesTimeRangeEnum, $defaultModsTabTimeRange: PreferencesTimeRangeEnum, $marketingEmails: Boolean, $notificationsActive: Boolean, $notificationsGameSpecific: Boolean, $reminder: PreferencesReminderEnum, $results: PreferencesResultsEnum, $subfeedsActivityTracked: Boolean, $subfeedsActivityYour: Boolean, $subfeedsAuthorTracked: Boolean, $subfeedsCommentsTracked: Boolean, $subfeedsCommentsYour: Boolean) {\\n  updatePreferences(\\n    adult: $adult\\n    adultBlurImages: $adultBlurImages\\n    bubbleReply: $bubbleReply\\n    comments: $comments\\n    defaultMediaTab: $defaultMediaTab\\n    defaultModsTab: $defaultModsTab\\n    defaultMediaTabTimeRange: $defaultMediaTabTimeRange\\n    defaultModsTabTimeRange: $defaultModsTabTimeRange\\n    defaultOrder: $defaultOrder\\n    defaultSearchType: $defaultSearchType\\n    defaultSearchView: $defaultSearchView\\n    disableProfileActivity: $disableProfileActivity\\n    displayLastActivity: $displayLastActivity\\n    dlLocation: $dlLocation\\n    download: $download\\n    imageShowcase: $imageShowcase\\n    marketingEmails: $marketingEmails\\n    notificationsActive: $notificationsActive\\n    notificationsGameSpecific: $notificationsGameSpecific\\n    reminder: $reminder\\n    results: $results\\n    subfeedsActivityTracked: $subfeedsActivityTracked\\n    subfeedsActivityYour: $subfeedsActivityYour\\n    subfeedsAuthorTracked: $subfeedsAuthorTracked\\n    subfeedsCommentsTracked: $subfeedsCommentsTracked\\n    subfeedsCommentsYour: $subfeedsCommentsYour\\n  ) {\\n    success\\n  }\\n}\\n    \",\"variables\":{\"adult\":true,\"adultBlurImages\":false},\"operationName\":\"UpdatePreferences\"}",
    "method": "POST",
    "mode": "cors"
});