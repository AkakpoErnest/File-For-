# Rohnvest - African-Focused Private Equity

A modern, institutional homepage for Rohnvest - a Dubai-headquartered private equity firm focused on West African businesses.

## 🚀 Quick Start

This is a Next.js 14 project with App Router and Tailwind CSS, ready to deploy on Vercel.

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── globals.css      # Global styles with Tailwind
│   ├── layout.tsx        # Root layout with Header & Footer
│   └── page.tsx          # Homepage
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
└── package.json          # Dependencies
```

## 🎨 Features

- **Modern Design**: Clean, institutional aesthetic with custom navy color scheme
- **Responsive**: Mobile-first design with Tailwind CSS
- **Typography**: Playfair Display (serif) and Inter (sans-serif) fonts
- **Sections**:
  - Hero section with call-to-action
  - Who We Are
  - Differentiation (Skin in the Game, On-the-Ground Expertise, Operational Partnership)
  - Strategic Sectors

## 🚢 Deployment

### Deploy to Vercel

1. Push this repository to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

The site will be live at `https://your-repo.vercel.app`

## 📝 Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  navy: "#0A1651",
  navyDark: "#070F3D",
  softGray: "#F4F6FA",
  // ...
}
```

### Content

- Homepage content: `app/page.tsx`
- Header/Footer: `app/layout.tsx`
- Global styles: `app/globals.css`

## 📄 License

© 2025 Rohnvest. All rights reserved.

