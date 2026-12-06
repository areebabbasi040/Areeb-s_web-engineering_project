# SMIU Events Portal

A modern, responsive multi-page university events portal built for the **SMIU Student Affairs Office** (Sindh Madressatul Islam University). The portal enables students to discover upcoming campus events, explore student societies, inspect event schedules and rules, register for activities online, and contact the Student Affairs Office.

> **Note on Office Sample Details:** Official Student Affairs Office email and phone details are included as clearly labeled sample values for front-end demonstration.

---

## Technologies Used

- **HTML5**: Semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), accessible labels, and structured headings.
- **CSS3**: Shared stylesheet (`css/style.css`) using `:root` custom properties, consistent heritage crimson/navy/gold color palette, Google Fonts (`Plus Jakarta Sans` & `Inter`), box shadows, card/button hover transitions, and responsive media queries.
- **Bootstrap 5.3.3 & Bootstrap Icons 1.11.3** (via official CDN): Navbar, Carousel, Cards, Responsive Grid (`1` / `2` / `4` columns), Badges, Accordion, Modals, Striped & Hoverable Table, Alerts, and Form Controls.
- **Vanilla JavaScript (ES6+)**: Modular scripts (`js/main.js`, `js/events.js`, `js/forms.js`) for active-page navbar highlighting, animated statistics counters, live title search, category filtering, query-string-driven event details consistency, and client-side form validation.
- **Git & GitHub**: Feature-branch workflow, pull requests, peer code reviews, and merge conflict resolution.

---

## Group Members & Responsibilities (4 Students)

| # | Full Name | Roll Number | GitHub Username | Assigned Feature Branch | Responsibilities |
|---|-----------|-------------|-----------------|-------------------------|------------------|
| 1 | **Muhammad Areeb** *(Team Lead)* | `bse-24s-040` | `@areebabbasi040` | `feature/homepage` | Repository setup, collaborator onboarding (including instructor `Hassan-Raza0`), `index.html` (Hero, Carousel, Upcoming Events, Why Join, Stats), shared Navbar/Footer, and base `css/style.css` design tokens. |
| 2 | **Hafeez ur Rehman** | `bse-24s-007` | `@Hafeez-Programmer` | `feature/events-page` | `events.html` (12 event cards, responsive 1/2/4-column grid, search bar, category filter, empty state, striped/hoverable schedule table), `event-details.html` (banner, metadata, accordion, quick registration modal), and `js/events.js`. |
| 3 | **Muhammad Haseeb** | `bse-24s-046` | `@Haseebkhalid786` | `feature/societies-registration` | `societies.html` (8 society cards, membership alert, Join Society modal), `register.html` (2-column desktop / 1-column mobile registration form with all required fields), and `js/forms.js` validation logic. |
| 4 | **Muhammad Hanzala** | `bse-24s-024` | `@Hanzalaamjad236` | `feature/contact-qa-docs` | `contact.html` (office contact form, sample office info, embedded campus map, 4-member Meet the Team cards), `js/main.js`, responsive QA testing at `360px` / `768px` / `1200px`, and `README.md` documentation. |

---

## Website Features

1. **Home (`index.html`)**
   - Sticky responsive Bootstrap navbar with active-page highlighting.
   - Full-width Hero section with campus background image, heading, description, highlight card, and CTA buttons linking to `events.html` and `societies.html`.
   - Bootstrap Carousel showcasing 3 featured university events.
   - Upcoming Events grid displaying 4 event cards + button to view all events.
   - "Why Join Our Events?" section with 4 feature cards and Bootstrap Icons.
   - Animated Statistics bar highlighting **48+ Total Events**, **18 Active Societies**, and **3,500+ Student Participants**.
2. **Events (`events.html`)**
   - 12 university event cards arranged in a responsive grid (`1` column on mobile `360px`, `2` columns on tablet `768px`, `4` columns on desktop `1200px+`).
   - Working Vanilla JS **Search by Title** and **Category Filter** dropdown with live result counter, reset button, and friendly "No Matching Events Found" state.
   - Responsive Bootstrap striped and hoverable **Semester Event Schedule** table.
3. **Event Details (`event-details.html`)**
   - Large event banner, full description, date, time, venue, organizer, and registration fee.
   - Consistent event data synced with `events.html` via URL parameter (`?id=<event-id>`).
   - Bootstrap Accordion with **Event Schedule**, **Speakers & Mentors**, and **Participation Rules**.
   - **Register Now** button opening a Bootstrap Modal with a validated quick-registration form.
4. **Societies (`societies.html`)**
   - Announcement Bootstrap Alert for Spring 2026 Society Membership Registration.
   - 8 student society cards with image, category badge, member-count badge, description, and **Join Society** button.
   - Interactive **Join Society Modal** that pre-selects the clicked society and validates student name, email, roll number, and society selection.
5. **Registration (`register.html`)**
   - Structured 2-column desktop / 1-column mobile Bootstrap form containing Full Name, Roll Number, Email, Phone, Department dropdown, Event Selection dropdown, Academic Year radio buttons, Areas of Interest checkboxes, Additional Message textarea, and Terms & Conditions checkbox.
   - Client-side JavaScript validation preventing invalid submissions and rendering clear inline feedback and a confirmation summary alert.
6. **Contact (`contact.html`)**
   - Validated Student Affairs Office contact form with instant success/error alerts.
   - Clearly labeled sample office address, email, phone, and visiting hours + embedded OpenStreetMap campus view.
   - **Meet the Team** section displaying 4 cards—one for every group member—with photograph, full name, roll number, GitHub username, and project responsibility.

---

## Project Folder Structure

```text
smiu-events-portal/
│
├── index.html
├── events.html
├── event-details.html
├── societies.html
├── register.html
├── contact.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── events.js
│   └── forms.js
│
├── images/
│   ├── hero-campus.jpg
│   ├── events/
│   │   ├── ai-hackathon.jpg
│   │   ├── cultural-fest.jpg
│   │   ├── sports-gala.jpg
│   │   ├── mun-debate.jpg
│   │   ├── robotics-expo.jpg
│   │   ├── startup-pitch.jpg
│   │   ├── photo-walk.jpg
│   │   ├── blood-drive.jpg
│   │   ├── cyber-workshop.jpg
│   │   ├── book-fair.jpg
│   │   ├── esports-cup.jpg
│   │   └── green-campus.jpg
│   ├── societies/
│   │   ├── tech-society.jpg
│   │   ├── debate-society.jpg
│   │   ├── cultural-society.jpg
│   │   ├── sports-club.jpg
│   │   ├── robotics-guild.jpg
│   │   ├── media-club.jpg
│   │   ├── welfare-society.jpg
│   │   └── business-society.jpg
│   ├── team/
│   │   ├── member-1.jpg
│   │   ├── member-2.jpg
│   │   ├── member-3.jpg
│   │   └── member-4.jpg
│   └── screenshots/
│       ├── home-desktop.png
│       ├── home-mobile.png
│       ├── events-desktop.png
│       ├── event-details-desktop.png
│       ├── societies-desktop.png
│       ├── register-desktop.png
│       └── contact-team-desktop.png
│
└── README.md
```

---

## Instructions to Run the Website

1. **Clone the repository**
   ```bash
   git clone https://github.com/areebabbasi040/Areeb-s_web-engineering_project.git
   cd Areeb-s_web-engineering_project
   ```
2. **Open locally**
   - **Option A (Recommended — Local HTTP Server):**
     Run a lightweight static server so all relative paths and query parameters behave identically to production:
     ```bash
     python -m http.server 8000
     ```
     Then open `http://localhost:8000/index.html` in Chrome, Edge, or Firefox.
   - **Option B (VS Code Live Server):**
     Right-click `index.html` and choose **Open with Live Server**.
   - **Option C (Direct File Open):**
     Double-click `index.html` in your file explorer.

---

## Screenshots

> Capture these screenshots in Chrome DevTools at `1280x800` (Desktop) and `360x800` (Mobile) and save them into `images/screenshots/` before final Classroom submission.

### Homepage — Desktop (`1200px+`) & Mobile (`360px`)
| Desktop View (`1280x800`) | Mobile View (`360x800`) |
|---|---|
| ![Homepage Desktop](images/screenshots/home-desktop.png) | ![Homepage Mobile](images/screenshots/home-mobile.png) |

### Key Portal Pages
| Events Directory (`events.html`) | Event Details (`event-details.html`) |
|---|---|
| ![Events Page](images/screenshots/events-desktop.png) | ![Event Details Page](images/screenshots/event-details-desktop.png) |

| Student Societies (`societies.html`) | Event Registration (`register.html`) |
|---|---|
| ![Societies Page](images/screenshots/societies-desktop.png) | ![Registration Page](images/screenshots/register-desktop.png) |

| Contact & Meet the Team (`contact.html`) |
|---|
| ![Contact and Team Page](images/screenshots/contact-team-desktop.png) |

---

## GitHub Teamwork Process (4-Member Workflow)

Our 4-person team followed a structured Git & GitHub collaboration workflow to mirror real-world front-end software engineering:

### 1. Repository Setup & Access
- Created repository named `Areeb-s_web-engineering_project` (`https://github.com/areebabbasi040/Areeb-s_web-engineering_project`).
- Added all 4 group members as collaborators with write permissions.
- Added Lab Instructor **`Hassan-Raza0`** (`https://github.com/Hassan-Raza0`) as a repository collaborator for verification and commit history review.

### 2. Feature Branch Strategy
No direct commits were pushed to `main`. Each member created a dedicated branch from `main`:
```bash
git checkout -b feature/homepage                 # Team Lead: Muhammad Areeb
git checkout -b feature/events-page              # Member 1: Muhammad Hafeez
git checkout -b feature/societies-registration   # Member 2: Muhammad Haseeb
git checkout -b feature/contact-qa-docs          # Member 3: Muhammad Hanzala
```

### 3. Meaningful Commit Convention
Each member authored descriptive, atomic commits (for example):
- `Add responsive homepage navbar and hero banner`
- `Create 12 event cards and schedule table on events page`
- `Implement live title search and category filter in events.js`
- `Add Join Society modal and client-side form validation`
- `Build contact page with 4-member team showcase`
- `Verify 360px mobile layout and update README screenshots`

### 4. Pull Requests & Peer Code Review Matrix
Every member opened a Pull Request into `main` and reviewed a teammate's PR before merging:
- **Muhammad Areeb** (`feature/homepage`) -> Reviewed by **Muhammad Hafeez**
- **Hafeez ur Rehman** (`feature/events-page`) -> Reviewed by **Muhammad Haseeb**
- **Muhammad Haseeb** (`feature/societies-registration`) -> Reviewed by **Muhammad Hanzala**
- **Muhammad Hanzala** (`feature/contact-qa-docs`) -> Reviewed by **Muhammad Areeb**

Reviewers inspected responsive breakpoints, semantic tags, alt text, CSS variable reuse, and console cleanliness before approving and merging.

---

## Merge Conflict Challenge & Resolution

### What Caused the Conflict?
During parallel development, both **Member 1 (`feature/homepage`)** and **Member 2 (`feature/events-page`)** updated the shared `css/style.css` file around the card and section styling block. After `feature/homepage` was merged into `main` with updated `.portal-card:hover` shadow rules and `.btn-smiu` hover transitions, `feature/events-page` introduced custom `.smiu-table` and `.filter-toolbar` rules in the same lower section of `css/style.css`, triggering a Git merge conflict when opening the PR into `main`.

### Which Files Were Affected?
- `css/style.css`

### How Did the Team Resolve It?
1. Pulled the latest `main` branch locally into `feature/events-page`:
   ```bash
   git checkout feature/events-page
   git pull origin main
   ```
2. Opened `css/style.css` in VS Code to inspect the `<<<<<<< HEAD`, `=======`, and `>>>>>>> main` conflict markers.
3. Preserved **both** sets of styles carefully—keeping Member 1's `.portal-card` and `.btn-smiu` transition rules intact while placing Member 2's `.smiu-table` and `.filter-toolbar` classes right below them in numbered order.
4. Verified all 6 pages in Chrome DevTools (`360px`, `768px`, `1200px`) to confirm no styles were overwritten, then committed the resolution:
   ```bash
   git add css/style.css
   git commit -m "Resolve merge conflict in css/style.css preserving card and table styles"
   git push origin feature/events-page
   ```

### What Did the Team Learn?
- Communicate before editing shared files like `css/style.css`.
- Organize shared stylesheets into clearly numbered, modular sections per component so concurrent edits rarely collide.
- Always pull `main` frequently and test all pages visually after resolving a conflict instead of blindly clicking "Accept Current" or "Accept Incoming".
live link:
https://areebsweb-engineeringproject.vercel.app/
