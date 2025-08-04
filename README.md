# Period Tracker Flow - Landing Website

A modern, responsive landing website for the Period Tracker Flow iOS app, built with Next.js and Tailwind CSS.

## Features

- 🎨 **Modern Design**: Clean, minimalist design with beautiful animations
- 📱 **Mobile-First**: Fully responsive design that works on all devices
- ⚡ **Fast Performance**: Built with Next.js for optimal performance
- 🎯 **SEO Optimized**: Proper meta tags and structured content
- 🔒 **Privacy Focused**: Content emphasizes privacy and data security
- 🎭 **Smooth Animations**: Subtle hover effects and fade-in animations

## Pages

- **Home** (`/`): Hero section, features, and call-to-action
- **Privacy Policy** (`/privacy`): Detailed privacy policy
- **Terms of Use** (`/terms`): Terms and conditions

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Fonts**: Inter (Google Fonts)
- **Deployment**: Ready for Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd web-period
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Homepage
│   ├── privacy/
│   │   └── page.tsx         # Privacy Policy page
│   └── terms/
│       └── page.tsx         # Terms of Use page
├── components/
│   ├── Header.tsx           # Navigation header
│   └── Footer.tsx           # Footer with links
```

## Customization

### Colors
The primary color scheme is defined in `tailwind.config.js`:
- Primary: Pink shades (`#ec4899`)
- Background: White and light gray
- Text: Dark gray and black

### Animations
Custom animations are defined in `tailwind.config.js`:
- `fade-in`: Smooth opacity transition
- `slide-up`: Slide up with opacity
- `bounce-gentle`: Subtle bounce effect

### Content
Update the content in the respective page files:
- `src/app/page.tsx` for homepage content
- `src/app/privacy/page.tsx` for privacy policy
- `src/app/terms/page.tsx` for terms of use

## Deployment

This project is ready for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

## Features Implemented

✅ **Homepage with Hero Section**
- App introduction and pitch
- Download button (App Store link)
- Smooth scroll navigation

✅ **Features Section**
- Period tracking
- Cycle and ovulation predictions
- Fertility insights
- Clean calendar interface
- Privacy and simplicity

✅ **Animations**
- Fade-in effects
- Hover animations
- Smooth scroll behavior
- Gentle bounce effects

✅ **Footer**
- Privacy Policy link
- Terms of Use link
- Support contact (mailto)
- App Store download button

✅ **Additional Pages**
- Privacy Policy page with comprehensive content
- Terms of Use page with legal information

✅ **Technical Requirements**
- Tailwind CSS styling
- Mobile-first responsive design
- Clean file structure
- Ready for Vercel deployment
- TypeScript implementation

## License

This project is private and proprietary to Period Tracker Flow.

## Support

For questions or support, contact: support@periodtrackerflow.com 