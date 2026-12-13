# FixIt Bengaluru

A local home-service booking web application for finding and booking verified electricians, plumbers, AC technicians, carpenters, painters, and appliance repair specialists across Bengaluru. Built with plain HTML, CSS, and vanilla JavaScript (classic scripts, no backend or build step).

## How to Run

Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, or Safari). All seeded data and bookings persist locally in `localStorage` through `shared/data.js`.

## Demo Logins

| Role | Email | Password | Starting Page |
| :--- | :--- | :--- | :--- |
| **Customer** | `aarav@fixit.in` | `customer123` | `naveen/my-bookings.html` |
| **Provider (Approved)** | `kiran@fixit.in` | `provider123` | `naveen/provider-dashboard.html` |
| **Provider (Pending)** | `rohan@fixit.in` | `provider123` | `naveen/provider-dashboard.html` |
| **Admin** | `admin@fixit.in` | `admin123` | `nitin/admin.html` |

One-click demo sign-in buttons for Customer, Provider, and Admin are also available on `neetushree/login.html`.

## Seeded Data & Core Flow

- **6 Service Categories:** Electrician, Plumber, AC Repair, Carpenter, Painter, Appliance Repair
- **12 Approved Providers** (+ 1 pending provider awaiting admin approval)
- **End-to-End Booking Flow:**
  1. Sign in as a customer (`aarav@fixit.in`)
  2. Search from `index.html` or filter in `neetushree/services.html`
  3. Open a technician's profile in `neha/profile.html` and click **Book now**
  4. Schedule a two-hour slot in `neha/booking.html` (pay technician directly after completion)
  5. Sign in as the provider (`kiran@fixit.in`) on `naveen/provider-dashboard.html`: **Accept** &rarr; **Start job** (In progress) &rarr; **Mark completed**
  6. Sign back in as the customer on `naveen/my-bookings.html` and submit a rating/review in `neha/review.html`
- **Admin Approval:** New providers created via `neetushree/signup.html?role=provider` remain hidden from public search until approved in `nitin/admin.html`.

## Team Members & Files

### Shared Modules (`shared/`)
- `shared/style.css` — Shared editorial stylesheet, responsive grids, cards, forms, badges, navbar & footer
- `shared/data.js` — Central `localStorage` data store, seed data, categories, providers, bookings, reviews, sessions
- `shared/auth.js` — Login, signup, logout, HTML escaping, and role-based route protection
- `shared/navbar.js` — Shared floating pill navbar and footer with relative path support

### Nikhith — Landing Page & Visual Assets
- `index.html` — Editorial landing page, hero search, service rows, how it works, top-rated pros, pro CTA
- `nikhith/landing.js` — Hero search routing, dynamic service list, top 4 rated providers
- `nikhith/img/` — Local service thumbnails (`service_*.jpg`) and provider photos (`pro_1.jpg`–`pro_12.jpg`)

### Naveen — Bookings, Dashboard & Info Pages
- `naveen/about.html` — About FixIt Bengaluru and team overview
- `naveen/contact.html` & `naveen/contact.js` — Support desk contact form with validation
- `naveen/my-bookings.html` & `naveen/my-bookings.js` — Customer booking tracker, status filter tabs, cancel & review links
- `naveen/provider-dashboard.html` & `naveen/provider-dashboard.js` — Provider job queue, stats, Accept / Start / Complete actions

### Neetushree — Auth & Service Discovery
- `neetushree/login.html` & `neetushree/login.js` — Sign-in form, validation, redirect handling, demo login buttons
- `neetushree/signup.html` & `neetushree/signup.js` — Customer and provider registration with role toggle
- `neetushree/services.html` & `neetushree/services.js` — Multi-filter directory (search, category, Bengaluru area, rating, max fee)

### Neha — Provider Profiles, Booking & Reviews
- `neha/profile.html` & `neha/profile.js` — Technician profile, skills, bio, verified customer reviews
- `neha/booking.html` & `neha/booking.js` — Two-hour slot scheduler, Bengaluru address validation, live booking summary
- `neha/review.html` & `neha/review.js` — Post-completion 1–5 star rating and review submission

### Nitin — Admin Console & Provider Settings
- `nitin/admin.html` & `nitin/admin.js` — Platform stats, pending provider approval/suspension, category management, demo reset
- `nitin/edit-profile.html` & `nitin/edit-profile.js` — Provider profile editor for category, area, visit fee, hours, skills, bio, availability
