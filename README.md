# MyProfile — MERN Stack Personal Portfolio Website

A complete, modern, responsive personal developer portfolio built with the **MERN Stack** (**MongoDB Atlas**, **Express.js**, **React.js + Vite**, **Node.js**), styled with **Tailwind CSS**, animated with **Framer Motion**, and integrated with **Cloudinary** and **Axios**.

---

## Key Features

- **Dark Navy & Neon Cyan Aesthetic**: `#06152B` background, `#091C35` glassmorphism cards, `#00D9FF` neon cyan & `#287BFF` electric blue gradients.
- **18 Continuous Single-Page Sections**:
  1. Sticky Navbar with active section highlighting & mobile hamburger menu
  2. Hero Section with glowing circular portrait & animated role cycling
  3. Technology Strip
  4. Recent Projects with category filters, GitHub & Live Demo links
  5. Services
  6. Statistics
  7. My Process
  8. About Me
  9. Education
  10. Technical Skills with scroll-animated progress bars & category tabs
  11. Work Experience timeline
  12. Certificates with interactive image preview modal
  13. Achievements
  14. Testimonials
  15. Frequently Asked Questions (interactive accordion)
  16. Contact CTA
  17. Contact Form with frontend/backend validation, honeypot spam protection, timing check & rate limiting
  18. Footer + floating Back-to-Top button
- **Publicly Accessible**: No login, registration, JWT, or admin dashboard.
- **Database-Driven**: All portfolio content is retrieved dynamically from MongoDB Atlas via Axios REST API requests.

---

## Folder Structure

```text
myprofile/
├── client/
│   ├── public/
│   │   └── Aarav_Mehta_Resume.pdf
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── AboutSection.jsx
│   │   │   ├── AchievementsSection.jsx
│   │   │   ├── BackToTop.jsx
│   │   │   ├── CertificatesSection.jsx
│   │   │   ├── ContactCtaSection.jsx
│   │   │   ├── ContactSection.jsx
│   │   │   ├── EducationSection.jsx
│   │   │   ├── ExperienceSection.jsx
│   │   │   ├── FaqSection.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── IconMapper.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProcessSection.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   ├── SectionHeader.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   ├── StatsSection.jsx
│   │   │   ├── TechStrip.jsx
│   │   │   └── TestimonialsSection.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/
│   ├── config/
│   │   ├── cloudinary.js
│   │   └── db.js
│   ├── controllers/
│   │   ├── contactController.js
│   │   └── portfolioController.js
│   ├── middleware/
│   │   ├── errorMiddleware.js
│   │   └── validationMiddleware.js
│   ├── models/
│   │   ├── Achievement.js
│   │   ├── Certificate.js
│   │   ├── ContactMessage.js
│   │   ├── Education.js
│   │   ├── Experience.js
│   │   ├── Profile.js
│   │   ├── Project.js
│   │   ├── Skill.js
│   │   └── Testimonial.js
│   ├── routes/
│   │   ├── contactRoutes.js
│   │   └── portfolioRoutes.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
└── README.md
```

---

## REST API Endpoints

| Method | Endpoint | Description | Collection |
| --- | --- | --- | --- |
| `GET` | `/api/health` | API health check | — |
| `GET` | `/api/profile` | Profile, bio, services, stats, process, FAQs, CTA | `profiles` |
| `GET` | `/api/education` | Academic history | `educations` |
| `GET` | `/api/skills` | Technical skills & proficiencies | `skills` |
| `GET` | `/api/experience` | Work experience timeline | `experiences` |
| `GET` | `/api/projects` | Portfolio projects | `projects` |
| `GET` | `/api/certificates` | Verified certificates | `certificates` |
| `GET` | `/api/achievements` | Awards & milestones | `achievements` |
| `GET` | `/api/testimonials` | Client & team testimonials | `testimonials` |
| `POST` | `/api/contact` | Validate, rate-limit, and save contact message | `contactmessages` |

---

## Getting Started

### 1. Configure Backend Environment

```bash
cd myprofile/server
cp .env.example .env
```

Update `server/.env` with your **MongoDB Atlas** `MONGO_URI` and **Cloudinary** credentials (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).

### 2. Install Dependencies & Seed Database

```bash
# Backend
cd myprofile/server
npm install
npm run seed
npm run dev
```

```bash
# Frontend (in a second terminal)
cd myprofile/client
npm install
npm run dev
```

### 3. Open the Application

- **Frontend (Vite)**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000/api/health`

---

## Production Build

```bash
cd myprofile/client
npm run build
```

---

## Testing APIs with Postman

1. `GET http://localhost:5000/api/profile`
2. `GET http://localhost:5000/api/projects`
3. `GET http://localhost:5000/api/skills`
4. `POST http://localhost:5000/api/contact` with JSON body:
   ```json
   {
     "name": "Jane Doe",
     "email": "jane@example.com",
     "subject": "Full-Stack Project Inquiry",
     "message": "Hi, I would like to discuss building a MERN application with you."
   }
   ```
   - Rate limited to 5 requests per 15 minutes per IP.
   - Validates field lengths, email format, honeypot (`website`), timing (`formStartedAt`), and spam patterns.
