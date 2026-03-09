# Prathamesh Zende - Java Developer Portfolio

A modern, minimalist portfolio website built with React, matching the design from the reference image. Features a clean layout with orange accents, white sections, and a dark contact area.

## Features

- **Header** - Logo, navigation links (Experience, Skills, Projects, Contact), Download CV button
- **Hero Section** - Introduction, profile image, GitHub & LinkedIn buttons
- **Technical Stack** - Spring Boot, Microservices, AWS, Docker, PostgreSQL, Spring Security
- **Professional Experience** - Career timeline with achievements
- **Education & Certifications** - Academic background and professional certifications
- **Projects** - Project cards showcasing work
- **Contact** - Contact form, email, location, social links
- **Responsive** - Works on desktop, tablet, and mobile

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

1. **Profile Image** - Replace the Unsplash URL in `src/components/Hero.jsx` with your image path (e.g., `src/assets/profile.jpg` or `/profile.jpg` in public folder).

2. **Personal Info** - Update email, location, social links in:
   - `src/components/Hero.jsx` - GitHub/LinkedIn URLs
   - `src/components/Contact.jsx` - Email, location, social URLs

3. **Experience & Education** - Edit arrays in:
   - `src/components/Experience.jsx`
   - `src/components/EducationCertifications.jsx`

4. **Projects** - Edit the projects array in `src/components/Projects.jsx`.

5. **Download CV** - Add your CV as `public/cv.pdf` or update the download link in `src/components/Header.jsx`.

6. **Contact Form** - Connect to your backend/email service in the `handleSubmit` function in `src/components/Contact.jsx` (e.g., Formspree, EmailJS, or custom API).

## Tech Stack

- React 19
- Vite 7
- React Icons
- CSS (no framework)
