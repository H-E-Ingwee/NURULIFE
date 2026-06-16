# NuruLife Productions — Website
 
> **"Shining Light, Transforming Lives."** — Matthew 5:14–16
 
A modern, multi-page website for NuruLife Productions — a Kenyan Christian media organization producing transformative films, stage productions, podcasts, and creative arts content.
 
---
 
## 📁 Folder Structure
 
```
nurulife-website/
├── index.html          → Home Page
├── about.html          → About Us & Team
├── productions.html    → All Productions
├── fellowship.html     → Creative Fellowship
├── services.html       → Production Services
├── blog.html           → Blog & Podcast
├── contact.html        → Contact & Partners
├── donations.html      → Give & Support
├── css/
│   ├── main.css        → Global styles, nav, footer, buttons, layout
│   └── animations.css  → All animations, effects, components
├── js/
│   └── main.js         → All JavaScript features
└── README.md           → This file
```
 
---
 
## 🎨 Brand Identity
 
### Colour Palette
 
| Name | Hex | CSS Variable | Usage |
|------|-----|-------------|-------|
| Maroon | `#730E20` | `--maroon` | Primary brand colour, headers, buttons |
| Maroon Dark | `#4a0912` | `--maroon-dark` | Dark backgrounds, gradients |
| Maroon Light | `#a01428` | `--maroon-light` | Hover states |
| Orange | `#F27D16` | `--orange` | Accent, CTAs, highlights |
| Orange Dark | `#c4620e` | `--orange-dark` | Orange hover states |
| Blue | `#032940` | `--blue` | Dark backgrounds, text |
| Blue Dark | `#021a2a` | `--blue-dark` | Darkest backgrounds |
| Blue Mid | `#041f33` | `--blue-mid` | Section backgrounds |
| White | `#ffffff` | `--white` | Text on dark, backgrounds |
| Light | `#f8f5f5` | `--light` | Light section backgrounds |
| Gray | `#333333` | `--gray` | Body text |
| Light Gray | `#666666` | `--lgray` | Secondary text |
| Extra Light Gray | `#999999` | `--xlgray` | Metadata, captions |
 
### Typography
 
| Font | Weights | Usage |
|------|---------|-------|
| **Montserrat** | 300, 400, 600, 700, 900 | All headings, logo, nav, buttons |
| **Open Sans** | 300, 400, 600 | All body text, descriptions, forms |
 
**Google Fonts link (add to every HTML `<head>`):**
```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;900&family=Open+Sans:wght@300;400;600&display=swap" rel="stylesheet"/>
```
 
### CSS Custom Properties
 
```css
:root {
  --maroon: #730E20;        --maroon-dark: #4a0912;
  --maroon-light: #a01428;  --orange: #F27D16;
  --orange-dark: #c4620e;   --blue: #032940;
  --blue-dark: #021a2a;     --blue-mid: #041f33;
  --white: #ffffff;         --light: #f8f5f5;
  --gray: #333333;          --lgray: #666666;
  --xlgray: #999999;        --border: rgba(0,0,0,0.08);
  --shadow: 0 4px 24px rgba(0,0,0,0.08);
  --shadow-lg: 0 16px 60px rgba(0,0,0,0.15);
  --radius: 16px;           --radius-sm: 8px;
  --transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
}
```
 
---
 
## 🔗 Required Links in Every HTML File
 
### In `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;900&family=Open+Sans:wght@300;400;600&display=swap" rel="stylesheet"/>
<link rel="stylesheet" href="css/main.css"/>
<link rel="stylesheet" href="css/animations.css"/>
```
 
### Before `</body>`:
```html
<script src="js/main.js"></script>
```
