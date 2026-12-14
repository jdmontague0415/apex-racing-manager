# Apex Racing Manager

[Play Apex Racing Manager](https://jdmontague0415.github.io/apex-racing-manager/)

## Play
Use Settings to export a JSON backup before switching devices or moving from the desktop file to the hosted game. Import replaces the active slot after confirmation.

Races start automatically. Invest in sponsorship and bleachers early, then build engine and cornering performance. The Garage also lets you change your team, driver, car number and colors. Winning a season enables promotion under League. You may stay in the current league as long as you want. Turn automatic racing off to hold the results between races.

## Develop and test
Use Node 24 with npm. Run these commands in the extracted folder.

    npm install
    npm run dev

For production and validation, stop the development server first.

    npm test
    npm run build
    npm run portable
    npm run smoke
    node balance.mjs
    npm run preview

The smoke test uses installed Google Chrome and free ports 5186 and 4186. It checks the development app, production site under /apex-racing-manager/ and portable HTML. It uses isolated browser profiles. The preview command prints the local URL. PWA caching is enabled in production only. No API credentials or runtime server software are needed for static hosting.

## GitHub Pages
Push to main to run tests, build dist and deploy with the Publish Apex workflow. Pages source must be GitHub Actions. Open the URL above and wait for Offline ready in Settings before disconnecting.

On iPhone open the HTTPS address in Safari, use Share → Add to Home Screen and enable Open as Web App if offered. Launch once online from the new icon, wait for Offline ready, then test again in airplane mode. Import your JSON in the installed app if it uses separate storage.

## Updates and saves
Close all game tabs and reopen online to allow a waiting service worker to activate. Only caches for this application scope are rotated. Device saves use a stable localStorage key and versioned JSON with a previous-valid backup. Browser storage can be cleared or evicted. Keep manual backups and use one active tab at a time. No cloud sync or online account is enabled.
