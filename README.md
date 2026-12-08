# Sean Wong  & Justin Chang | Portfolio (CCT360 Project 2)

A 3-page interactive portfolio for CCT360H5 Web Development and Design II. It extends Sean‘s Project 1 portfolio, with Justin's insights and notions on UI/UX. The case study is the ROCSAUT (Taiwan Republic of China Student Association at the University of Toronto) Sponsor Map, a bilingual map we built for the Taiwanese Students' Association at UTM.

- **Live site:** https://seannnnnnnnnnnnnnnnn.github.io/cct360-project2/
- **Repo:** https://github.com/Seannnnnnnnnnnnnnnnn/cct360-project2
- **Figma blueprint:** https://www.figma.com/design/DtT3KUji3RWtSbnk0AhXQo/CCT360-Project-2?node-id=0-1&t=tVYALl38aPXzuDK0-1

## Team

- **Sean Wong:** Main developer (HTML, CSS, JavaScript), the data, the images and alt text, the git history, and contributed to the README.
- **Justin Chang:** Main UI/UX designer responsible for the Figma blueprint (frames and style guide), assisted with code, and contributed to the README.

## Pages

| Page | File | What it is |
|---|---|---|
| Hub | `index.html` | Intro, About box, and 8 portfolio cards drawn from `js/data.js` |
| Case study | `detail.html` | ROCSAUT Sponsor Map: overview, images, Q&A, outcomes, project details |
| Contact | `contact.html` | Contact form with live checks |

## Theme and design

Warm cream, charcoal and terracotta. The aim was an approachable, editorial look that suits marketing and storytelling work.

| Role | Colour | Hex |
|---|---|---|
| Page background | Warm cream | `#FAF7F2` |
| Text | Soft charcoal | `#262322` |
| Cards, navbar, footer | Sand | `#E5DDD3` |
| Accent | Terracotta | `#C85A32` |

Buttons use a slightly deeper terracotta (`#B24E28`) and links use `#9E3E1B`, so white text and link text stay easy to read. Dark mode uses warm dark browns instead of black. The colours, spacing and radius are CSS variables at the top of `css/style.css`, and we override Bootstrap's primary colour tokens there so primary-themed Bootstrap components match the design.

We used Bootstrap 6 (the course files). Two layouts are our own CSS: **Flexbox** for the footer and **CSS Grid** for the Project details box on the case study page.

## Design (Figma)

The blueprint for index.html is in Figma (link at the top). PNG exports are in the design/ folder:
- index-desktop-1440.png and index-mobile-390.png: the hub page at 1440px and 390px wide
- style-guide.png: the colour styles, text styles, button and card component

The Figma file uses Roboto. The live site uses the Bootstrap default font. The colours match.

## Interactive features

1. **Dark mode** (every page): the button in the navbar switches the whole site between light and dark by changing `data-bs-theme` on the `<html>` tag. The button text and `aria-pressed` update too.
2. **Save and the Saved counter** (hub page): each card has a Save button. It toggles an outline, changes its text to Saved, and updates the Saved count in the navbar.
3. **Read more / Show less** (case study): shows and hides an extra paragraph, and updates the button text and `aria-expanded`.
4. **Contact form with live checks** (contact page): a live character counter on the message box, and checks on submit for required fields, a valid email, and a message of at least 10 characters. Errors appear under each field, focus moves to the first error, and a thank-you message shows when the form is valid.

Also from Bootstrap: the drawer menu on phones, the Details pop-up dialog on every card, and the Q&A accordion on the case study page.

## Responsive and accessibility

- Checked at 390px (phone), 768px (tablet) and 1200px (desktop) with no sideways scrolling.
- Cards go 1, 2 and 3 across. The navbar turns into a drawer menu on small screens.
- Every image has alt text. Every form field has a label, and errors are linked to their fields with `aria-describedby`.
- Everything works with the keyboard (Tab, Enter, Escape).
- Text colours were checked for contrast in both light and dark mode.

## Code notes

- `js/data.js` holds an array of 8 objects. `js/main.js` loops over it to build the cards and their Details dialogs.
- JavaScript uses only patterns from class: `querySelector`, `addEventListener`, `classList.toggle`, template literals, `map` and `join`, event delegation with `closest`, the form validity API, and `textContent` for text typed by visitors.
- Code that only belongs on one page is wrapped in an `if`, because `querySelector` gives `null` on pages without that element.

```
index.html  detail.html  contact.html
css/   bootstrap.min.css  style.css
js/    bootstrap.bundle.min.js  data.js  main.js
images/   card graphics, Sponsor Map screenshots, favicon
design/   Figma exports
```

## Images and credits

- `images/sponsor-map.jpg` and `images/card-help.jpg`: Sean‘s own screenshots of the ROCSAUT Sponsor Map.
- The other card graphics (`thule-na`, `thule-malmo`, `rocsaut`, `utehksa`, `willing-industry`, `education`, `languages`) and `favicon.svg` are simple SVG graphics generated with Claude as placeholders. They contain only text and shapes, no logos or photos.
- Bootstrap 6 CSS and JS are the files provided by the course.

## AI statement

We used Claude and ChatGPT as our main support tools throughout this project, while keeping the core vision and direction our own. We decided to extend Sean's Project 1 portfolio and chose the ROCSAUT Sponsor Map as Sean's case study. Sean coordinated the workload with Justin, discussed and selected the cream and terracotta theme, and wrote all the content based on Sean's own personal experience. Claude helped Sean plan the structure, test-run the site, catch bugs, and identify areas for improvement. When Sean requested specific adjustments—like fixing colour contrast or refining the tablet layout—Claude updated the code and ran automated tests to check for errors. Sean also made sure to prompt Claude to keep the JavaScript aligned with the exact concepts we covered in class. Justin used ChatGPT to assist with his overall UI/UX design direction, specifically in text styles, color styles, and also layout ideas to check if the prototype fits all of the requirement and rubric in the instruction for the Figma portion, and also achieved Sean's preferences on the website's appearance and user flow, to further aligned with our frontend development. In addition, ChatGPT and Claude also helped with us in the structure of how to write down detailed information in README, such as more clearly expressed content.

## Known limits

- The contact form only checks the input and shows a thank-you message. It does not send the message anywhere.
- Saved items and dark mode reset when you go to another page, because nothing stores them.
- The card graphics are placeholders.
