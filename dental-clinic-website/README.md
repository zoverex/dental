# Lumina Dental Spa Website

A modern, responsive dental clinic website built with HTML, Tailwind CSS, JavaScript, and Framer Motion-style animations.

## 🌟 Features

- **4 Complete Pages**: Homepage, About Us, Services, Contact
- **Modern Animations**: Scroll reveal, fade effects, hover interactions
- **SEO Optimized**: Meta tags, Open Graph, semantic HTML
- **Responsive Design**: Mobile-first, works on all devices
- **Modular Structure**: Easy to maintain and update

## 📁 Project Structure

```
dental-clinic-website/
├── public/             # Deployed static site (Cloudflare assets root)
│   ├── index.html      # Homepage
│   ├── about.html      # About Us & Team
│   ├── services.html   # All Services
│   ├── contact.html    # Book Appointment & FAQ
│   ├── css/
│   │   └── styles.css  # Custom styles
│   ├── js/
│   │   └── main.js     # JavaScript functionality
│   └── assets/
│       └── images/     # Images folder
├── wrangler.jsonc      # Cloudflare Workers static assets config
├── package.json        # Wrangler tooling + deploy scripts
└── .gitignore
```

## 🚀 Tech Stack

- HTML5
- Tailwind CSS (via CDN)
- Vanilla JavaScript
- Google Fonts (Playfair Display, Inter)
- Material Symbols Icons

## 📦 Deployment

This website is deployed on **Cloudflare**. The repo contains a [`wrangler.jsonc`](./wrangler.jsonc) config that serves `public/` as Cloudflare Workers static assets.

### Option A — Cloudflare Workers (via wrangler config in this repo)

```bash
npm install
npm run deploy        # runs `wrangler deploy`
```

> Requires Cloudflare auth: run `npx wrangler login` once, or set `CLOUDFLARE_API_TOKEN`.

Local preview:

```bash
npm run dev           # runs `wrangler dev`
```

### Option B — Cloudflare Pages (Git integration)

1. Push to GitHub
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Select this repository
4. Build command: (leave empty — static site)
5. Build output directory: `/public`
6. Deploy!

## 🎨 Pages Overview

### Homepage
- Hero section with trust badges
- Why Choose Us features
- Services preview
- Patient testimonials
- Team preview
- CTA section

### About Us
- Our story
- Mission statement
- What makes us different (bento grid)
- Full team showcase
- Trust badges & certifications

### Services
- 8 detailed service cards
- Before/After gallery with drag scroll
- CTA section

### Contact
- Appointment request form
- Contact information
- Working hours
- FAQ accordion

## ⚡ JavaScript Features

- Mobile menu toggle
- Scroll reveal animations
- Counter animations
- FAQ accordion
- Form validation & submission
- Smooth scrolling
- Active navigation highlighting
- Gallery drag scroll
- Back to top button

## 🔧 Customization

### Colors
Edit CSS variables in `public/css/styles.css`:
```css
:root {
    --color-primary: #003b5a;
    --color-tertiary: #67fcc6;
    /* ... */
}
```

### Content
Simply edit the HTML files to update content:
- `public/index.html` - Homepage
- `public/about.html` - About page
- `public/services.html` - Services page
- `public/contact.html` - Contact page

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is for demonstration purposes.

---

Built with ❤️ for Lumina Dental Spa