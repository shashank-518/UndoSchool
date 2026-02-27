<div align="center">

<img src="Output/ss1_hero_dark.png" alt="UndoSchool — Hero Dark Mode" width="100%" />

<br/><br/>
 
# 🎓 UndoSchool

### *Learn a New Skill — Everyday, Anytime, and Anywhere.*

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-7c3aed?style=flat-square)](CONTRIBUTING.md)

<br/>

[🚀 Live Demo](#) &nbsp;·&nbsp; [🐛 Report Bug](#) &nbsp;·&nbsp; [💡 Request Feature](#) &nbsp;·&nbsp; [📖 Docs](#)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Components](#-components)
- [Responsive Design](#-responsive-design)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 About

**UndoSchool** is a modern kids' e-learning platform that connects young learners (ages 1–20) with expert teachers across subjects like coding, robotics, mathematics, arts, and science. Built with React and Vite, it features a polished UI with full dark/light mode, responsive carousels, time-based course filtering, and a complete authentication experience.

> *"Making learning fun, engaging, and accessible for every child — everywhere."*

---

## 📸 Screenshots

<br/>

### 🌙 Dark Mode — Hero + Age Selector

<img src="Output/ss1_hero_dark.png" alt="Hero Section — Dark Mode" width="100%" />

<br/>

---

### ☀️ Light Mode — Hero + Age Selector

<img src="Output/ss3_hero_light.png" alt="Hero Section — Light Mode" width="100%" />

<br/>

---

### 🔐 Authentication Modal

<div align="center">
  <img src="Output/ss2_auth.png" alt="Auth Modal — Sign Up" width="420" />
</div>

<br/>

> Full Sign In / Sign Up modal with real-time validation, password strength meter, social login, and animated success state.

---

### 👩‍🏫 Learn from Top Teachers

<img src="Output/ss4_teachers.png" alt="Top Teachers — Infinite Scroll Carousel" width="100%" />

<br/>

---

### 📚 Course Carousels

<img src="Output/ss5_courses.png" alt="New Launches & Featured Courses" width="100%" />

<br/>

---

## ✨ Features

### 🎨 UI & Design
- **Dark / Light mode** — smooth transition across all components
- **Fully responsive** — mobile (< 768px), tablet (768–1023px), desktop (≥ 1024px)
- **Spring animations** — `cubic-bezier(.34,1.56,.64,1)` physics on cards and buttons
- **Glassmorphism navbar** — blur backdrop with sticky positioning
- **Custom branded favicon** — graduation cap icon matching brand identity

### 🔐 Authentication
- Email **or** Indian phone number (10-digit) support
- Live password strength bar — Weak → Fair → Good → Strong
- Show / Hide password toggle
- Social login buttons — Google & Facebook
- Forgot password link
- Animated checkmark success state → auto-close
- Modular modal — `Field`, `SocialBtn`, `StrengthBar` as separate components

### 📚 Courses & Filtering
- **New Launches** carousel — 1 to 4 cards based on screen width (`ResizeObserver`)
- **Featured Courses** carousel — same adaptive system
- **Popular Categories** — pill filter tabs across 8 subjects
- **Filter with Time** — Morning / Afternoon / Evening / Late Evening slots
- Horizontal course cards with thumbnail, tags, rating, price, and cart button

### 👩‍🎓 Age Selector
- 20 age groups — 1–2 yrs through 19–20 yrs
- Colour-coded chips with spring pop animation on hover
- 3-column grid on mobile, single row on desktop

### 👩‍🏫 Teacher Carousel
- Infinite auto-scroll (pauses on hover)
- Spinning gradient avatar ring on hover
- Follow / Unfollow toggle with state
- Star ratings, subject tag pills, student count

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 |
| **Build Tool** | Vite 5 |
| **Styling** | Tailwind CSS + inline styles |
| **Icons** | Lucide React |
| **Fonts** | Poppins · Nunito · Comic Neue |
| **Animations** | CSS keyframes + cubic-bezier springs |
| **State** | React `useState` / `useEffect` / `useRef` |
| **Responsive** | `ResizeObserver` API + CSS `clamp()` |
| **Validation** | Custom `utils/validate.js` |
| **No external UI libs** | 100% custom components |

---

## 🚀 Getting Started

### Prerequisites

```
Node.js >= 18.0.0
npm    >= 9.0.0
```

### Install & Run

```bash
# Clone
git clone https://github.com/shashank-518/Undoschool.git
cd undoschool

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build   # outputs to /dist
npm run preview # preview the production build locally
```

---

## 📁 Project Structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
│
├── assests/                          # Static media
│   ├── Hand.gif
│   ├── Happy.gif
│   ├── HeroBoy.png
│   └── HeroGirl.png
│
├── components/
│   ├── Navbar.jsx                    # Sticky nav · mobile drawer · auth triggers
│   ├── HeroSection.jsx               # Landing banner · search bar · badges
│   ├── HangingElement.jsx            # Floating stat badge (500+ Courses, Rating…)
│   ├── AgeSelector.jsx               # 20-chip age group selector
│   ├── StudentLogo.jsx               # Orbiting stars logo mark
│   ├── ThemeToggle.jsx               # Dark / Light toggle button
│   │
│   ├── Modal/                        # Authentication modal (split into sub-components)
│   │   ├── AuthModal.jsx             # Main modal shell · mode switcher · form
│   │   ├── Field.jsx                 # Reusable input with label + error
│   │   ├── SocialBtn.jsx             # Google / Facebook login button
│   │   └── StrengthBar.jsx           # 4-segment password strength indicator
│   │
│   ├── NewFeature/                   # Course carousels
│   │   ├── NewLaunches.jsx           # Container — renders two CourseCarousels
│   │   ├── CourseCarousel.jsx        # Adaptive 1–4 card carousel (ResizeObserver)
│   │   ├── CourseCard.jsx            # Individual course card
│   │   ├── ArrowButton.jsx           # Prev / Next arrow button
│   │   └── Divider.jsx               # Section separator line
│   │
│   ├── Teaching/                     # Teacher section
│   │   ├── Combine.jsx               # Section wrapper · heading
│   │   ├── TeacherCard.jsx           # Teacher profile card
│   │   └── TeacherCourselDemo.jsx    # Infinite auto-scroll carousel
│   │
│   ├── PopularCatogeries/            # Category-filtered courses
│   │   ├── PopularCatogeriespreview.jsx   # Pills + filtered carousel
│   │   └── Carousel.jsx              # Carousel used inside popular categories
│   │
│   └── FilterTime/                   # Time-slot filtered courses
│       ├── FilterWithTime.jsx        # Time chip selector · carousel wrapper
│       ├── HorizontalCousel.jsx      # Horizontal course carousel
│       ├── HorizontalCourseCard.jsx  # Wide landscape course card
│       └── ArrowButton.jsx           # Prev / Next (FilterTime variant)
│
├── Data/                             # Static data / mock API
│   ├── ages.js                       # Age chip config (label, color)
│   ├── Teachers.js                   # Teacher profiles array
│   │
│   ├── NewFeatureData/
│   │   ├── Coureses.js               # New Launches courses array
│   │   ├── Featured.js               # Featured courses array
│   │   └── TagPalette.js             # Tag color palette config
│   │
│   ├── PopularCatogeries/
│   │   ├── Categories.jsx            # Category pill config (id, label, icon, color)
│   │   └── Courses.js                # Courses with category field
│   │
│   └── FilterTimeData/
│       ├── Time_Slots.jsx            # Slot config (id, label, time, icon)
│       ├── Courses.js                # Courses with slot field
│       └── Tag_Colors.js             # Tag color config for horizontal cards
│
└── utils/
    └── validate.js                   # Form validation (email, phone, password rules)
```

---

## 🧩 Components

### `<Navbar />`
Sticky glassmorphism header. Responsive across all 3 breakpoints — hamburger drawer on mobile, partial nav on tablet, full nav on desktop. Triggers `<AuthModal>` with correct initial mode.

| Prop | Type | Description |
|---|---|---|
| `dark` | `boolean` | Current theme state |
| `setDark` | `function` | Theme toggle setter |

---

### `<AuthModal />`
Animated auth modal split into 4 sub-components for clean separation of concerns.

| Sub-component | Purpose |
|---|---|
| `AuthModal.jsx` | Shell, mode tabs, form logic, success state |
| `Field.jsx` | Input + label + error message |
| `StrengthBar.jsx` | 4-segment password strength indicator |
| `SocialBtn.jsx` | Google / Facebook button with hover state |

| Prop | Type | Description |
|---|---|---|
| `isOpen` | `boolean` | Visibility |
| `onClose` | `function` | Close callback |
| `initialMode` | `"login" \| "signup"` | Starting tab |
| `dark` | `boolean` | Theme |

---

### `<CourseCarousel />`
Responsive carousel using `ResizeObserver`. Flex-layout arrows — never overlap cards.

| Container Width | Cards Shown |
|---|---|
| ≥ 1060px | 4 |
| 780 – 1059px | 3 |
| 520 – 779px | 2 |
| < 520px | 1 |

---

### `<HorizontalCousel />`
Same `ResizeObserver` system for the FilterTime section.

| Container Width | Cards Shown |
|---|---|
| ≥ 1020px | 3 |
| 660 – 1019px | 2 |
| < 660px | 1 |

---

### `<TeacherCarouselDemo />`
Infinite `requestAnimationFrame` scroll. Clones the teacher array ×3 for seamless looping. Pauses on `mouseenter`.

---

### `<PopularCatogeriespreview />`
8 subject category pills — Coding, Robotics, Maths, English, Arts, Science, Music, Chess. Filters the course carousel on click. 3-column pill grid on mobile.

---

### `<FilterWithTime />`
4 time slots — Morning, Afternoon, Evening, Late Evening. Each maps to a filtered course list. 2-column chip grid on mobile.

---

## 📱 Responsive Design

All components support 3 breakpoints with no layout breaks:

| Breakpoint | Width | Key Behaviour |
|---|---|---|
| **Mobile** | `< 768px` | Hamburger nav · 1 carousel card · 3-col age chips · 2-col time chips |
| **Tablet** | `768 – 1023px` | Compact nav · 2–3 carousel cards · 4-col age chips |
| **Desktop** | `≥ 1024px` | Full nav · 3–4 carousel cards · single-row chips |

### Key techniques used
- `clamp(min, vw, max)` — fluid font sizes and padding
- `calc(px / designWidth * 100vw)` — proportional hero badge positions
- `ResizeObserver` API — dynamic carousel card count
- `flex` row layout for carousel arrows (zero overlap guaranteed)
- CSS Grid `repeat(N, 1fr)` — chip grids on mobile

---

## 🤝 Contributing

1. **Fork** this repository
2. Create your branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m "feat: add my feature"`
4. Push: `git push origin feature/my-feature`
5. Open a **Pull Request**

Please follow the existing code style — inline styles for component-specific rules, Tailwind for layout utilities.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

<div align="center">

Built with ❤️ for young learners everywhere

⭐ **If you found this helpful, give it a star!** ⭐

</div>