# Bhosale Agro Mart

Agriculture-focused platform providing quality agricultural products and solutions for farmers.

**Live:** https://ashutoshpalhare.github.io/AgroMart/

## Structure (after restructure)

```
AgroMart/
├── css/
│   └── common.css          # Shared design tokens + unified header/nav
├── js/
│   └── main.js             # Shared navigation drawer + utilities
├── index.html              # Home
├── about.html
├── agriculture-solutions.html
├── agro-consultancy.html
├── services.html
├── products-details.html
├── farmer-corner.html
├── government-schemes.html
├── membership.html
├── franchise.html
├── careers.html
├── gallery.html
├── contact.html
├── *.css                   # Page-specific styles
└── *.js                    # Page-specific scripts
```

## Unified Navigation

All pages now use **one consistent navigation**:

- Sticky header with brand logo + Enquire Now button
- Slide-in drawer menu (right side) with search
- Announcement bar (dismissible)
- Active page highlighting
- Same look on Home, About, Services, and every other page

## Run locally

Just open any HTML file in a browser, or use a simple server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Tech

- Pure HTML / CSS / JS (static site)
- Font Awesome 6 icons
- Google Fonts (DM Sans + Playfair Display)
- No build step required
