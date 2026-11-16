# Apurva_playwright - Playwright (JavaScript) setup

## One-time setup
    npm install
    npx playwright install

## Run
    npm test                 # all browsers, headless
    npm run test:headed      # see the browser
    npm run test:ui          # interactive UI mode
    npm run test:chromium    # one browser only
    npm run report           # open HTML report
    npm run codegen          # record a test

Structure: tests/ (specs), pages/ (page objects), playwright.config.js, .env (BASE_URL).
