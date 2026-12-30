# Personal Portfolio

**Oasis Infobyte Internship · Web Development & Designing · Level 1 · Task 2**

My portfolio, set out like a simple personal homepage: one column, a big name, plain tags for skills, a short list of projects and a way to contact me. Built with **HTML5 and CSS3**, plus a small **JavaScript** file for the phone menu and the active menu link.

## Live demo
Once GitHub Pages is turned on for the repo: https://ilakkiyaram05.github.io/OIBSIP/WebDev-L1-Portfolio/

## Personal details
The page uses my name, role, email, LinkedIn and GitHub. To add a photo, put it inside `.avatar`, e.g. `<img src="images/me.jpg" alt="Ilakkiya R">`.

## Feature checklist

| Requirement | How I did it |
|---|---|
| Profile/hero section with name, role and photo or avatar | Intro with a round avatar placeholder, the name in large type and the role underneath |
| About Me section (2–3 sentences) | Three sentences plus a line with city and college |
| Skills section as a visual grid or list | Two tag lists: "Comfortable with" and "Still learning" (dashed outline) |
| Projects section with at least 2 project cards | Three project entries with title, tech used, a short description and a GitHub link |
| Contact section with name, email and LinkedIn/GitHub icons | Name, email and LinkedIn and GitHub links, each with a small line icon |
| Smooth scroll navigation | `scroll-behavior: smooth` in CSS, and JavaScript that leaves room for the sticky header |
| Consistent branding | One colour scheme (ink, white, one blue for links, yellow highlight) and the same two fonts everywhere: Instrument Serif for big headings, IBM Plex Sans for everything else |
| Fully responsive | One flexible column with a breakpoint at 600px: the intro stacks and the menu turns into a toggle |

## What the JavaScript does (`script.js`)
- Opens and closes the menu on phones (and closes it with Escape or after you pick a link)
- Underlines the menu item for the section you're reading
- Updates the year in the footer

Without JavaScript the page still works: the menu links show normally and CSS handles the smooth scroll.

## Run it
Open `index.html` in a browser.

## Files
```
WebDev-L1-Portfolio/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Screenshots
Add desktop and phone screenshots to a `screenshots/` folder here.

## Built with
HTML5 · CSS3 · JavaScript · Google Fonts

---
Made by Ilakkiya R for the Oasis Infobyte internship · [GitHub](https://github.com/ilakkiyaram05) · [LinkedIn](https://www.linkedin.com/in/ilakkiya-ram)
