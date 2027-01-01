# Progress log

## 2026-12-29 Session 1: Basic Starting Setup
- Done:
    - Set up Node.js and Git in VS Code (new PC setup).
    - Pushed the starter project to GitHub:
        - content data, search logic and tests, basic search page, project pages

## 2026-12-29 Session 2: Content and Design Notes
- Done:
    - Added introduction, drone and VR case studies, and Engineering Expo invitation.
    - Updated experience entries and coursework.
    - Added Currently Learning, resume PDF, VR video and drone repository link.
- Design:
    - Keyboard inspired by Kiiboom Phantom 98 Clear. Mood: clean, icy, crystal.
    - Raised, blocky keycaps with a soft color change to #5d9ac5 when pressed.
    - Fonts: to be chosen during design.
- Search flow (replaces live results in the concept doc):
    - Start with the search bar, keyboard and suggested keywords.
    - While typing, show related keywords.
    - Show results on Enter or when a suggestion is clicked.
    - If nothing matches, show alternative keywords.
- Still open:
    - Drone case study: data flow, challenge, end-to-end results, lessons.
    - VR case study: lessons learned.
    - Project screenshots.
    - Confirm final resume edits.
    - Decide on a compact keyboard for phones.
- Next: build the suggestion and results flow, then the virtual keyboard.

## 2026-12-30 Session 1: Keyboard and search
- Done:
    - Fixed the "py", "Resume" and "project" searches, with tests.
    - Built keyword suggestions, submit-to-search, Clear, Browse all, ?q= addresses and a permanent resume link.
    - Built a 75% flat keyboard and a 3D keyboard whose keys sink and light up with the physical keyboard.
- Design change:
    - Keyboard now inspired by the Kiiboom Jade 75 (Clear), without its branding.
    - Translucent white keys that light #5d9ac5 only when pressed.
- During the overall website design:
    - [x] Adjust the keyboard lighting and default colors (they currently feel a bit boring).
- Still to do:
    - [x] Check accessibility and loading speed of the 3D keyboard.
- Lower priority:
    - [ ] Click the 3D keys.
    - [ ] Camera angle controls.
    - [ ] Compact keyboard for phones, after the computer site is complete.

## 2026-12-31 to 2027-01-01 Day 3: Design and content
- Done:
    - Searches and replies now show as a scrollable conversation that stays until Clear.
    - "relevant coursework" and "personal information" searches work, with a test (10 tests pass).
    - Font: Inter, hosted with the site.
    - Styled results and project pages, with bold detail labels and no category labels.
    - Matched the clickable keyboard to the 3D keyboard.
    - Shortened both case studies and removed all TODOs.
    - Added demo videos: VR (YouTube, presentation link kept) and drone (public/drone-demo.mp4, used with the owner's permission). The videos replace screenshots.
    - Drone video: username covered or cut; first 0.1 s trimmed.
    - Updated the resume and added Python unittest to skills. Gymnasium is left off.
- Still to do (Day 4):
    - [ ] Test on desktop, tablet and phone sizes, including touch.
    - [ ] Test keyboard-only use and a screen reader (NVDA), and rerun the accessibility check.
    - [ ] Check every link, the resume, the videos and the project pages.
    - [ ] Review all public information for privacy and accuracy.
    - [ ] Run npm.cmd test, npm.cmd run build and npm audit (5 reported: 3 moderate, 2 high; do not use --force).
    - [ ] Add a screenshot to the README, update its status list and tools, and update this log.
    - [ ] LAST, after approval: deploy to GitHub Pages (set site and base, check internal links), test the live site on a phone, add the live link to the README.
- After launch:
    - [ ] Click the 3D keys.
    - [ ] Camera angle controls.
    - [ ] Compact keyboard for phones.
