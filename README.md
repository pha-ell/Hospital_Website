# St. Raphael Medical Center

A fictional hospital website for a JavaScript fundamentals course. Built with React 18, Vite, React Router 6, Tailwind CSS 4, and lucide-react. Artwork uses CSS and inline SVG only.

## Run locally

Requires Node.js 20.19+ or a supported newer release.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is restricted.

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. Static hosts must rewrite unknown paths to `index.html` for React Router routes. Hanken Grotesk loads from Google Fonts; the site falls back to sans-serif when offline.

## Routes

| Route                            | Page                                                             |
| -------------------------------- | ---------------------------------------------------------------- |
| `/`                              | Home: care overview, departments, doctors, stories, and FAQs     |
| `/departments`                   | Six departments with links to filtered doctors                   |
| `/doctors`                       | Search by name/title, department filter, and availability filter |
| `/doctors?department=cardiology` | URL-persisted department filter                                  |
| `/doctors/:id`                   | Doctor profile or missing-profile fallback                       |
| `/appointments`                  | Validated appointment request and saved requests                 |
| `/appointments?doctor=1`         | Prefilled department and doctor                                  |
| `/about`                         | Hospital story and values                                        |
| `/contact`                       | Fictional contact information and local-only form                |
| `*`                              | Not-found page                                                   |

## JavaScript concepts

Concept comments appear alongside the relevant source.

| Concept                 | Demonstration                                                                     |
| ----------------------- | --------------------------------------------------------------------------------- |
| Variables               | `src/data/site.js`: `const hospital`, `stats`                                     |
| Data types              | `src/data/doctors.js`: strings, numbers, booleans, and arrays                     |
| Objects                 | Doctor/department entries; `src/pages/About.jsx`: nested `story.hospital`         |
| Arrays                  | Doctors, departments, stats, values, testimonials                                 |
| `.filter()`             | `src/lib/filters.js`: combined doctor filters                                     |
| `.map()`                | `src/pages/Home.jsx`: render department, doctor, and testimonial lists            |
| `.find()`               | `src/data/doctors.js` and `src/data/departments.js`: item lookup                  |
| `.slice()`              | `src/pages/Home.jsx`: first three doctors                                         |
| `.join()`               | `src/lib/filters.js`: initials; `src/pages/DoctorProfile.jsx`: languages and days |
| Functions               | `src/lib/filters.js`, `src/lib/validation.js`, `src/lib/appointments.js`          |
| Destructuring           | `filterDoctors` parameters; `src/components/DepartmentCard.jsx`                   |
| Default parameters      | `filterDoctors` defaults to empty filters                                         |
| Template literals       | Department links, profile links, local dates, and CSS class names                 |
| Ternaries               | Availability labels in `src/components/DoctorCard.jsx`                            |
| `&&` in JSX             | Inline errors, mobile navigation, and appointment confirmation                    |
| `Object.keys()`         | `isFormValid` and focusing the first invalid appointment field                    |
| Number coercion         | `getDoctorById` converts route/query strings with `Number()`                      |
| `try/catch` and JSON    | Reading/writing browser-local requests                                            |
| Asynchronous functions  | Simulated save delay in appointment submission                                    |
| React state and effects | Filters, form state, modal keyboard handling, route changes, section reveals      |
| `useMemo`               | Combined doctor filtering                                                         |

## Behavior and storage

- `srmc_appointments` in localStorage contains requests on this browser only. Requests are prepended and marked **Pending confirmation**.
- Missing or invalid storage reads return an empty array. Failed writes preserve form input and show an error.
- Appointment forms use custom inline validation, accessible error associations, and first-invalid-field focus. Changing a department clears the doctor. Unavailable doctors cannot be booked.
- Preferred dates and times are requests; the demonstration does not check actual clinic availability or send confirmations.
- The modal supports Escape, backdrop click, close button, keyboard focus trapping, and focus restoration.
- Contact submission displays a local success message without sending or storing the message.
- Section observers only trigger fade-ins, never layout sizing. Reduced-motion settings disable animation.
- All doctors, testimonials, statistics, history, and contact details are fictional. Use fictional form entries. This is not a real hospital and no appointment is actually scheduled.

## Interaction polish

Applied the `emil-design-eng` skill (Emil Kowalski's design engineering philosophy) to the existing interface:

- Sweep buttons use interruptible 220ms transitions and subtle 140ms pointer-press feedback. Disabled buttons do not play hover effects.
- Hover movement is limited to devices with a fine pointer and hover support, avoiding sticky effects on touchscreens.
- Confirmation dialogs enter gently after pointer interaction. Keyboard-triggered dialogs and all dismissals remain instant. Reduced-motion settings remove movement.
- Menu and modal-close controls have at least 44px touch targets. The mobile menu closes with Escape, restores focus to its trigger, and fits short screens.
- Focus outlines inherit the foreground color so they remain visible on dark surfaces. A stable scrollbar gutter prevents content shifting when a dialog opens.
- The appointment button keeps its width while saving and exposes its busy state to assistive technology.

All changes use CSS and the existing React components. No animation libraries, custom hooks, or additional product features were added.

## Verification

Run `npm run build` to check production compilation. No tests or test framework are included, as requested.

Manual review: combine all doctor filters and reset them; follow a department link; open valid/invalid doctor profiles; verify booking prefills; submit an empty form; save a valid fictional request and refresh; close the modal with each supported method; check the contact confirmation, mobile navigation, keyboard access, and narrow layouts.

## Deviations

None in architecture or requested scope. Supporting root files (`package.json`, lockfile, `index.html`, `vite.config.js`, and `.gitignore`) are included to make the required source tree runnable. The fictional contact information and statistics fill unspecified mock content. The emergency strip uses forest, as explicitly requested; no decorative red is used.
