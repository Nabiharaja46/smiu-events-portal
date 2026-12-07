# SMIU Events Portal

A responsive, frontend-only university events and student societies web portal built for **Sindh Madressatul Islam University (SMIU)**.

## Live & Repository Links
- **GitHub Repository:** https://github.com/Nabiharaja46/smiu-events-portal

## Technologies Used
- **HTML5** – Semantic structure across six interconnected pages
- **CSS3** – Custom styling (`css/style.css`) with responsive media queries and CSS variables
- **Bootstrap 5.3.3 & Bootstrap Icons** – Responsive grid, sticky navbar, hero/carousel, cards, modals, and form validation
- **Vanilla JavaScript (ES6)** – Live search, category filtering, society modal pre-selection, and interactive form feedback (`js/main.js`)
- **Git & GitHub** – Branching workflow, conflict resolution, and version control

## Website Pages
1. `index.html` – Home page with hero banner, featured events carousel, upcoming events cards, benefits, and campus stats
2. `events.html` – Full events directory with real-time search bar and category filter
3. `event-details.html` – Detailed event schedule, venue, and registration call-to-action
4. `societies.html` – Student societies directory with interactive "Join Society" modal
5. `register.html` – Event registration form with client-side validation and confirmation alert
6. `contact.html` – Student Affairs contact details and validated inquiry form

## Team & Contribution Breakdown
- **Nabiha Raja Mahfooz (BSE-24S-036)** – Home page (`index.html`), responsive UI/CSS (`css/style.css`), broken asset fixes across pages, JavaScript interactions & form validation testing, end-to-end page linking/QA, GitHub repository setup, branching, merge conflict resolution, and `README.md` documentation.

## Git Branching & Merge Conflict Documentation
To demonstrate collaborative Git workflow and conflict resolution:
1. Created a feature branch `feature/docs-update` from `main` and committed a documentation update (`c9172c4`).
2. Switched back to `main` and committed a conflicting change on the same line of `README.md` (`ea8419c`).
3. Merged `feature/docs-update` into `main` (`git merge feature/docs-update`), triggering:
   `CONFLICT (content): Merge conflict in README.md`
4. Resolved the conflict by removing the `<<<<<<< HEAD`, `=======`, and `>>>>>>> feature/docs-update` conflict markers, finalizing the complete project documentation in `README.md`, staging the resolved file (`git add README.md`), and committing the merge resolution.