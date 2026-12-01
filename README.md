# Theseus

Theseus is a free, public repair atlas. Visitors can browse repair guides, track steps, and write their own guides without creating an account. My Guides includes a document editor with a reader preview, numbered steps, purchase links, photos, attachments, and a five-star difficulty scale.

## Open in WebStorm

1. In WebStorm, choose **Open** and select this `Theseus` folder.
2. Select **Theseus Desktop and Mobile** from the run configuration menu. It requires a local Node.js interpreter and has no package dependencies.
3. Run the configuration to open the regular site at `http://127.0.0.1:4178/` and a phone-width frame at `http://127.0.0.1:4178/mobile`. Both previews use the same local site and browser data.
4. In **Settings → Tools → Startup Tasks**, add the run configuration to open both previews when this project starts.

Edit the application files under `dist`. The public deployment packages that folder. The mobile frame is available only from the local preview server.

## Ship map

The first homepage visit in a browsing session plays a short overhead sailing intro and stays on the ship map. Select a destination to zoom into its label and open a right-side panel on desktop or a bottom sheet on phones. Tap the boat preview or use **Back to ship** to return to the map. The wheel opens Guides, the mast wrench opens Settings, and the harbor port opens Home. **Standard view** opens the regular site navigation. Reduced motion stops the intro, sea motion, and transitions.

Draft text in the guide editor, Repair Assistant, and Parts Agent saves on the current browser. Personal guide draft attachments stay available during the open tab session. Use **Save guide** to store a finished guide and its files.

## Photo Repair Assistant

Take or upload one photo and write a short description. Gemini reports visible clues, what it can't confirm, and safe first steps. When Gemini is unavailable, Theseus suggests curated guides using the description.
The parrot can read curated or generated steps aloud and advance when you use voice commands on supported browsers. Gemini follow-up questions reuse the repair photo from the current analysis.

1. Create a key in [Google AI Studio](https://aistudio.google.com/apikey). Choose an eligible free-tier project to try the app without enabling billing.
2. For WebStorm, create the Git-ignored `.env.local` file in the project root and add `GEMINI_API_KEY=your_key_here`. Restart **Theseus Desktop and Mobile**.
3. For the hosted site, add `GEMINI_API_KEY` to its production runtime environment as a secret and redeploy.

The worker sends the repair instructions with each request. If you want to edit them, change `repairInstructions` in `worker/site-worker.js`. Optional `GEMINI_MODEL` overrides the default model, `gemini-3.8-flash`.

## Where things live

- `dist/index.html` — page structure, accessible navigation, search, filters, and guide containers.
- `dist/styles.css` — the responsive visual system: Aegean blue, clay, cream, repair seams, and large type.
- `dist/app.js` — search, filtering, saved guides, guide views, video playback, and local step progress.
- `dist/harbor.js` and `dist/voyage.css` — ship artwork, sailing intro, map controls, and destination transitions.
- `dist/guides.js` and `dist/extra-guides.js` — the 32 repair guides and source links.
- `dist/ai.js` and `dist/guide-search.js` — the Repair Assistant and browser-based guide search.
- `dist/my-guides.js` — the personal guide library, reader, and editor.
- `dist/model-viewer.js` and `dist/mesh-geometry.js` — the local STL and OBJ geometry preview.
- `dist/parts-tools.js` — the manufacturer request draft.
- `dist/workspace.css` — the personal guide screens, dark mode, and desktop banner slots.
- `.openai/hosting.json` — site hosting configuration.

## Content and safety

Guides are short original overviews with links to the manufacturer or published repair instructions. Electronics repairs that require an exact model name it up front. Parts buttons open searches, so visitors should check fit and seller information before ordering. Videos are credited to their creators and embedded only after a visitor presses Play.

## Homepage artwork

- `dist/assets/theseus-logo.png` — the supplied Theseus ship-and-wrench artwork. The same image appears in the harbor animation.
- `dist/assets/simple-waves.png` — [Simple Waves](https://openclipart.org/detail/230630/simple-waves) by j4p4n, [CC0 via Openclipart](https://openclipart.org/share).
- `dist/assets/greek-trireme.jpg` — [Trireme](https://commons.wikimedia.org/wiki/File:Trireme.jpg) by F. Mitchell, U.S. Military Academy. The archive lists it as public domain in the United States.

Saved guides, personal guides, step progress, and settings live in the visitor's browser storage. Personal guides stay on that browser and can be lost if its site data is cleared. The assistant sends the resized photo and description to Gemini only when the visitor asks for analysis. External video, source, font, and parts sites have their own policies.

The 3D viewer opens STL and OBJ files locally. The Spare Parts Agent shows verified manufacturer contact routes and prepares an editable request. Visitors can open an addressed message in their email app or copy it into an official support form.

### Enable direct manufacturer email

Set `RESEND_API_KEY` as a hosted secret, `PARTS_FROM_EMAIL` to an address on a verified sender domain, and `PARTS_SEND_USERS` to the comma-separated sign-in emails allowed to send from the site. Save and deploy with the updated environment. The API accepts reviewed messages only from those signed-in users and only for the manufacturer email addresses in its server-side directory. Replies go to the sender’s sign-in email. The local preview uses the email app and support links.

## Presentation constraint

The website uses written instructions so it remains useful and accessible. A separate slideshow or video for the presentation should communicate through images, actions, and narration, with no on-screen words as required by the assignment.
