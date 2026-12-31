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