adeena-ata
visit-murree
Repository navigation
Code
Issues
Pull requests
Actions
Projects
Wiki
Security and quality
Insights
Settings
Files
Go to file
t
T
css
images
wireframes
README.md
about.html
gallery.html
index.html
places.html
plan.html
script.js
sitemap.png
travel.html
visit-murree
/
script.js
in
main

Edit

Preview
Indent mode

Spaces
Indent size

2
Line wrap mode

No wrap
Editing script.js file contents
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
/* =========================================================
   Visit Murree - script.js
   Group: Byte Voyagers   |   CSC-114 ICT Project, Deliverable 3

   This one file is linked on EVERY page, just before </body>:
       <script src="js/script.js"></script>

   It has 4 features:
     1. Dark mode button          (all pages)
     2. Trip enquiry form check   (plan.html)
     3. Trip cost calculator      (plan.html)
     4. FAQ accordion             (plan.html)

   Each feature first checks that its HTML exists on the page.
   So the same file works on every page without errors.
   ========================================================= */


/* ---------------------------------------------------------
   FEATURE 1: DARK MODE
   A button with id="themeToggle" adds or removes the class
   "dark" on <body>. The CSS file has the dark colours.
   The choice is remembered with localStorage, so the next
   page opens in the same mode.
   --------------------------------------------------------- */
var themeButton = document.getElementById("themeToggle");

// Read the saved choice (inside try, because some browsers block storage)
var savedTheme = null;
try {
    savedTheme = localStorage.getItem("murreeTheme");
} catch (e) {
    savedTheme = null;
}

if (savedTheme === "dark") {
Use Control + Shift + m to toggle the tab key moving focus. Alternatively, use esc then tab to move to the next interactive element on the page.
