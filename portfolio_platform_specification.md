# Project Specification: Francis Xavier Mutyaba — Software & Web Developer Portfolio

## 1. Executive Summary & Platform Vision

Design and build a fast, accessible, high-converting single-page developer portfolio for **Francis Xavier Mutyaba**, a certified web developer and Harvard CS50 graduate based in Kyegera, Uganda.

**Core Objectives:**
* Position Francis as a well-rounded, job-ready junior software and web developer who bridges modern front-end web design with foundational computer science engineering.
* Showcase live web applications, client-ready websites, and algorithmic programming projects built with C, Python, SQL, and JavaScript.
* Convert visitors—hiring managers, internship coordinators, scholarship committees, and freelance clients—into direct inquiries via friction-free contact channels.
* Resolve all structural HTML/CSS issues from the initial prototype while upgrading the visual polish, interactivity, and responsiveness.

---

## 2. Candidate Profile & Brand Copy (Freshly Written)

Use the following polished, original copy throughout the application:

* **Full Name:** Francis Xavier Mutyaba (Brand Header: **Francis** `Xavier`)
* **Professional Title:** Full-Stack Web Developer · Harvard CS50 Graduate
* **Location:** Kyegera, Uganda
* **Availability Badge:** `Available for Internships, Junior Roles & Freelance Projects`
* **Spoken Languages:** English, Luganda, Lusoga

### 2.1 Hero Section Copy
* **Eyebrow Tag:** `WEB DEVELOPER & CS50 GRADUATE`
* **Main Headline:** *"Crafting fast, responsive web experiences backed by solid computer science."*
* **Hero Subheadline:** *"Certified in modern web development and a graduate of Harvard’s CS50, I turn ideas into clean, reliable websites and software—from responsive front-end interfaces to Python and SQL applications."*
* **Primary CTA Button:** `Explore My Work` (scrolls to `#projects`)
* **Secondary CTA Button:** `Download Resume` (links cleanly to `Francis_Xavier_CV.pdf` with `download` attribute)
* **Portrait Image:** `WhatsApp Image 2026-11-20 at 2.50.32 PM.jpeg` (`object-position: 50% 22%`)

### 2.2 About Section Copy
* **Eyebrow Tag:** `ABOUT ME`
* **Section Headline:** *"Bridging thoughtful web design with core software engineering."*
* **Lead Statement:** *"I am a Ugandan web developer passionate about building digital products that are intuitive, accessible, and engineered to perform on every device."*
* **Narrative Bio:** *"After completing my advanced secondary studies at Kakugumbe Senior Secondary School in 2024, I earned my Certificate in Website Development at Era92 Elevate Hub in 2026—mastering responsive layouts, JavaScript interactivity, and CMS platforms. Determined to go deeper beneath the surface of the web, I completed Harvard University's CS50: Introduction to Computer Science, earning my certificate after building projects in C, Python, SQL, and Flask. Today, I combine visual craftsmanship with algorithmic problem-solving and am eager to contribute to an ambitious engineering team."*
* **4 Quick-Fact Highlight Cards:**
  1. **Harvard CS50 Certified** — *Completed CS50x Computer Science · 2026*
  2. **Web Development Certified** — *Era92 Elevate Hub · Feb – Sep 2026*
  3. **Multilingual Communicator** — *Fluent in English, Luganda & Lusoga*
  4. **Based in Uganda** — *Kyegera, Central Region (Open to Remote & On-Site)*

---

## 3. Visual Identity & Design System

* **Color Tokens:**
  * `--navy`: `#16324F` (Primary brand dark, hero & contact background, primary headings)
  * `--teal`: `#0E7C7B` (Section eyebrows, infinite ticker strip, progress fills, CTA banners)
  * `--gold`: `#F2B84B` (Primary action buttons, portrait offset frame, status highlights)
  * `--ink`: `#1F2933` (Primary body copy)
  * `--muted`: `#52606D` (Secondary descriptions & metadata)
  * `--soft`: `#F0F4F8` (Alternating light section backgrounds)
  * `--line`: `#D9E2EC` (Card borders & dividers)
  * `--footer`: `#0F2438` (Footer surface)
* **Typography:** `'Plus Jakarta Sans', system-ui, sans-serif` (400, 500, 600, 700, 800).
* **Component Styling:**
  * Pill-shaped action buttons (`border-radius: 999px`) with smooth upward hover translation.
  * Elevated cards (`border-radius: 20px`, `1.5px solid var(--line)`) with subtle shadow transitions on hover.
  * Hero portrait framed with `border-radius: 28px` and a crisp `20px 20px 0 var(--gold)` offset block.
  * Strict adherence to `@media (prefers-reduced-motion: reduce)` for accessibility.

---

## 4. Detailed Page Architecture & Content

### 4.1 Sticky Navigation Bar
* **Left:** Brand wordmark (`Francis` in white, `Xavier` in gold).
* **Right:** Smooth-scroll links (`About`, `Skills`, `Services`, `Projects`, `Credentials`, and a gold pill CTA `Get in Touch`).
* **Mobile Behavior:** Accessible hamburger toggle (`aria-expanded`) opening a clean vertical drawer that closes automatically upon link selection.
* **Scroll-Spy Enhancement:** Highlight the active navigation link dynamically as the user scrolls past each section.

### 4.2 Infinite Tech Ticker (Marquee)
* Full-width `--teal` banner seamlessly looping core technologies separated by `--gold` dots (pauses on hover):
  `HTML5` · `CSS3` · `JavaScript` · `Bootstrap` · `Python` · `C` · `SQL` · `Flask` · `WordPress` · `Webflow` · `Git`

### 4.3 Technical Skills & Proficiency
* **Section Headline:** *"Tools, Languages & Technologies"*
* **Subheadline:** *"A balanced toolkit spanning modern front-end development, CMS platforms, and foundational computer science."*
* **3 Categorized Skill Cards** (with scroll-triggered animated progress bars):
  1. **Front-End Engineering:**
     * `HTML5 & Semantic Markup` — Proficient (`85%`, Navy)
     * `CSS3 & Responsive Design` — Proficient (`85%`, Navy)
     * `Bootstrap` — Comfortable (`75%`, Teal)
     * `JavaScript (ES6+)` — Intermediate (`65%`, Teal)
  2. **Computer Science & Back-End (CS50):**
     * `Python` — Comfortable (`70%`, Teal)
     * `C Programming` — Comfortable (`65%`, Teal)
     * `SQL & Relational Databases` — Comfortable (`65%`, Teal)
     * `Flask Web Framework` — Intermediate (`60%`, Teal)
  3. **CMS & No-Code Platforms:**
     * `WordPress` — Proficient (`80%`, Navy)
     * `Webflow` — Proficient (`80%`, Navy)
     * `Git & GitHub` — Comfortable (`70%`, Teal)
* **Next Focus Callout Banner:** Highlighted gold-bordered strip listing current areas of active exploration: `React`, `REST APIs`, `TypeScript`, `Node.js`, `UI/UX Accessibility`.

### 4.4 Services ("How I Can Add Value")
* **Section Headline:** *"Solutions I Deliver"*
* **Subheadline:** *"Dependable, mobile-first websites and web applications tailored for startups, schools, organizations, and growing businesses."*
* **3 Interactive Service Cards** (transitioning to deep `--navy` with `--gold` accents on hover/focus):
  1. **`01` Custom Responsive Websites:** Fast, accessible, mobile-first websites engineered from scratch with clean HTML, CSS, and JavaScript.
  2. **`02` WordPress & Webflow Development:** Easy-to-manage business, educational, and portfolio sites built so your team can update content effortlessly.
  3. **`03` Full-Stack Web Apps & Interactive Features:** Dynamic forms, database-backed Python/Flask tools, and custom UI interactions that elevate user engagement.
* **Conversion Banner (Teal):** *"Ready to launch your next web project?"* — *"Let's discuss your goals and bring your vision online."* + Gold CTA button (`Start a Conversation`).

### 4.5 Filterable Project Portfolio
* **Section Headline:** *"Featured Projects & Coursework"*
* **Subheadline:** *"Selected client-style websites and CS50 software projects demonstrating practical problem-solving."*
* **Filter Tabs:** `All Projects`, `Web Development`, `CS50 & Software`
* **Project Cards (with rich visual preview headers instead of plain text spans):**
  1. **MamaCare Web Platform** (`CS50 & Software` / Full-Stack)
     * *Description:* A maternal health and care web application designed to provide accessible guidance and digital support, built as a practical software solution.
     * *Tags:* `Python`, `HTML/CSS`, `JavaScript`, `Web App`
     * *Links:* Live Demo (`https://mamacare-web.pages.dev/`) · GitHub (`https://github.com/francisavier11-byte`)
  2. **VitaHealth Web Platform** (`Web Development`)
     * *Description:* A modern, responsive healthcare and wellness website featuring clean service layouts, mobile-first navigation, and accessible typography.
     * *Tags:* `HTML5`, `CSS3`, `Bootstrap`, `JavaScript`
     * *Links:* Live Site (`https://francisavier11-byte.github.io/vitahealth`) · Source Code (`https://github.com/francisavier11-byte`)
  3. **Rabito Digital Experience** (`Web Development`)
     * *Description:* A custom multi-section business website built during intensive web development training, optimized for cross-device compatibility and speed.
     * *Tags:* `WordPress`, `Responsive UI`, `CSS3`
     * *Links:* Live Site (`https://rabito.unaux.com`)
  4. **CS50x Capstone & Problem Set Suite** (`CS50 & Software`)
     * *Description:* A collection of memory-safe C algorithms, data structure implementations, Python automation scripts, and SQL queries completed for Harvard's CS50 certificate.
     * *Tags:* `C`, `Python`, `SQL`, `Data Structures`
     * *Links:* Explore Repositories (`https://github.com/francisavier11-byte`)

### 4.6 Credentials, Education & CS50 Milestone Showcase
* **Section Headline:** *"Education & Certifications"*
* **Subheadline:** *"A documented track record of academic achievement and hands-on technical training."*
* **Interactive Scroll-Progress Timeline:**
  1. **2026 — Certified** | **CS50: Introduction to Computer Science** — *Harvard University (Online)*
     * *Details:* Earned official CS50 certificate covering algorithmic thinking, memory management in C, data structures, Python, SQL, HTML/CSS/JavaScript, and Flask.
  2. **2026 — Certified** | **Certificate in Website Development** — *Era92 Elevate Hub, Lungujja (Kosovo)*
     * *Details:* Intensive 8-month practical training (Feb – Sep 2026) in front-end engineering, responsive design, WordPress, and Webflow.
  3. **2024 — Completed** | **Uganda Advanced Certificate of Education (UACE)** — *Kakugumbe Senior Secondary School, Kassanda*
  4. **2022 — Completed** | **Uganda Certificate of Education (UCE)** — *Bombo Senior Secondary School, Luweero*
  5. **2017 — Completed** | **Primary Leaving Examination (PLE)** — *Bombo Mixed / St. Joseph, Luweero*
* **CS50 Mastery Milestone Grid (All Stages Completed — Navy Cards with Gold Checkmarks):**
  * **Stage 01 (Completed):** Computational Thinking & Scratch
  * **Stage 02 (Completed):** C Programming, Arrays & Memory
  * **Stage 03 (Completed):** Algorithms & Data Structures
  * **Stage 04 (Completed):** Python & Relational SQL Databases
  * **Stage 05 (Completed):** Full-Stack Web (HTML, CSS, JS, Flask) & Final Certification

### 4.7 Contact Section & Footer
* **Section Headline:** *"Let’s Build Something Great Together"*
* **Lead Copy:** *"Whether you are hiring for a junior developer role, offering an internship or scholarship, or need a reliable website built from scratch—I would love to hear from you."*
* **Direct Contact Cards:**
  * **Email:** `Francisavier11@gmail.com` (with interactive `Copy` button + `"Copied!"` confirmation feedback)
  * **Phone:** `+256 773 434 081` (`tel:+256773434081`)
  * **WhatsApp:** Direct Chat (`https://wa.me/256708806862`)
  * **GitHub:** `github.com/francisavier11-byte` (`https://github.com/francisavier11-byte`)
  * **LinkedIn:** `Francis Xavier` *(Prompt user to insert final LinkedIn profile URL slug)*
  * **Location:** `Kyegera, Uganda` (`Referees available upon request`)
* **Interactive Message Form:**
  * Fields: `Full Name`, `Email Address`, `Project or Opportunity Details`
  * Client-side validation with clear status messaging and instant `mailto:` launch (structured cleanly so a Formspree/Web3Forms endpoint can be dropped in effortlessly).
* **Footer:**
  * Brand mark, dynamic year copyright (`© 2026 Francis Xavier Mutyaba · Kyegera, Uganda`), and smooth `Back to top ↑` button.

---

## 5. Technical Implementation Standards (Fixing v1 Issues)

The generated codebase must strictly adhere to the following engineering requirements:
1. **Valid Semantic HTML5:** All content sections (`hero` through `contact`) must reside inside a single `<main>` landmark between `<header>` and `<footer>`. Every `<ol>`, `<ul>`, and `<section>` must be properly closed.
2. **Clean Asset & External Links:** Ensure `href="Francis_Xavier_CV.pdf"` has no stray whitespace, all GitHub buttons point to `https://github.com/francisavier11-byte`, and all external links include `target="_blank" rel="noopener noreferrer"`.
3. **Complete CS50 Milestone Grid:** Render the full 5-stage completed CS50 mastery grid (replacing the old "In progress" toggle button from v1).
4. **Rich Project Card Visuals:** Replace plain text labels in `.project-thumb` with styled geometric browser/code preview illustrations or custom SVG artwork so cards look polished immediately.
5. **Single-File or Clean Modular Output:** Ensure zero console errors, full keyboard focus accessibility, and responsive breakpoints at `900px`, `760px`, and `560px`.