# Leafy Corner – Landing Page

**Oasis Infobyte Internship · Web Development & Designing · Level 1 · Task 1**

A landing page for **Leafy Corner**, a made-up shop that posts you one house plant a month. Built with **HTML5 and CSS3 only**, no JavaScript. Even the phone menu works with a hidden checkbox and a label.

I went for black outlines, hard shadows and flat lime and pink blocks, a bit like stickers on a notebook, and kept the writing short and plain.

## Live demo
Once GitHub Pages is turned on for the repo: https://ilakkiyaram05.github.io/OIBSIP/WebDev-L1-LandingPage/

## Feature checklist

| Requirement | How I did it |
|---|---|
| Fixed or sticky navigation bar with at least 3 links | `position: sticky` top bar with 4 links: What you get, How it works, Boxes, Questions |
| Hero section with headline, subheadline and call-to-action | `<h1>` headline, a paragraph under it, and a "Pick a box" button |
| At least 2 distinct content sections | What's in the box, How it works, Boxes (prices) and Questions |
| Footer with placeholder contact/social links | Footer with a placeholder email, phone number and social links |
| Consistent colour palette | Ink, paper white, lime, pink and leaf green, saved once as CSS variables and reused everywhere |
| Responsive layout with Flexbox or Grid | Grid for the hero, the "what's in the box" layout, the price boxes and the footer; Flexbox for the nav and the steps. Breakpoints at 860px and 680px |
| No element overlap; spacing set on purpose | `box-sizing: border-box` on everything, set padding and margins on every block, `scroll-padding-top` so headings don't hide under the sticky bar, and the tilted boxes are straightened on phones |
| Clean typography, at least 2 font sizes | Archivo for headings (h1, h2, h3 sizes) and Karla for body text |

## Run it
Open `index.html` in a browser. Nothing to install.

## Files
```
WebDev-L1-LandingPage/
├── index.html
├── style.css
└── README.md
```

## Screenshots
Add desktop and phone screenshots to a `screenshots/` folder here.

## Built with
HTML5 · CSS3 (Grid, Flexbox, custom properties, media queries) · Google Fonts

---
Made by Ilakkiya R for the Oasis Infobyte internship · [GitHub](https://github.com/ilakkiyaram05) · [LinkedIn](https://www.linkedin.com/in/ilakkiya-ram)
