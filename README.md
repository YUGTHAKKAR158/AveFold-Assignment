# Yug Thakkar | Digital portfolio

Run npm ci then npm run dev and open the local URL Vite prints.
npm run build checks TypeScript and builds dist. npm run preview serves the build.
npm test builds and runs Playwright in Microsoft Edge. Tests use a simulated clipboard and refresh light.png, dark.png and portfolio.png.

Edit src/data.ts for personal details, skills, project copy and repositories. For a public project set its url to the full public HTTPS address and visibility to "public". Keep private URLs null. The same entry controls both the skill dialog and portfolio. The browser receives all bundled data so never store secrets here.

The initial theme is chosen before React renders. The two sides share a grid cell, so the taller side sets the height. The inactive side is inert. Native dialogs sit outside the rotating article. Motion preferences are respected in CSS and Motion for React.

Artwork includes the supplied public/yug.png, original inline landscape and technology marks from Simple Icons. The site needs no server-side services. Clipboard access requires localhost or HTTPS.
