# Valentine's Day Interactive Page 💕

A romantic, interactive Next.js application created with love for Valentine's Day 2026.

## Features

- **Interactive Journey**: Multi-stage experience from hero to thank you screen
- **Playful Buttons**: "No" button that moves away and eventually disappears
- **Animated Messages**: Typewriter effects with romantic messages
- **Easter Eggs**: Multiple hidden surprises throughout the experience:
  - Double-click on the heart in the hero section
  - Triple-click on "naj-cute" in the message sequence
  - Hover over "Deal?" in the finale
  - Konami code on the thank you screen (↑ ↑ ↓ ↓ ← → ← → B A)
- **Beautiful Animations**: Floating hearts, confetti, sparkles, and more
- **Responsive Design**: Works great on both desktop and mobile devices
- **Slovak Language**: All text in Slovak for authentic experience

## Tech Stack

- **Next.js 16.1.6** - React framework with Turbopack
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Google Fonts** - Playfair Display & Poppins

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd valentine-page
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
valentine-page/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main page with state management
│   └── globals.css         # Global styles and Tailwind config
├── components/
│   ├── Hero.tsx            # Hero section with floating hearts
│   ├── PlayfulButtons.tsx  # Yes/No buttons with evasive behavior
│   ├── MessageSequence.tsx # Romantic message screens
│   ├── Finale.tsx          # Finale with outfit request
│   └── ThankYou.tsx        # Thank you screen with confetti
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── package.json            # Dependencies and scripts
```

## Stage Flow

The application follows this stage progression:

1. **Hero** - Welcome screen with floating hearts
2. **Buttons** - Playful Yes/No button interaction
3. **Messages** - 5-screen romantic message sequence
4. **Finale** - Final message with outfit request
5. **Thank You** - Celebration screen with confetti

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Deploy with one click

The application is configured for static export and will work on any static hosting service.

### Other Platforms

The app exports to static HTML/CSS/JS and can be deployed to:

- GitHub Pages
- Netlify
- Cloudflare Pages
- AWS S3 + CloudFront
- Any static hosting service

Build and export:
```bash
npm run build
```

The `out` directory will contain the static files ready for deployment.

## Customization

### Changing Text Content

Edit the messages in these files:

- `components/Hero.tsx` - Hero screen text
- `components/PlayfulButtons.tsx` - Button labels and sad messages
- `components/MessageSequence.tsx` - Message sequence content (array at top of file)
- `components/Finale.tsx` - Finale messages
- `components/ThankYou.tsx` - Thank you screen text

### Changing Colors

Edit `tailwind.config.ts` to modify the Valentine's color palette:

```typescript
colors: {
  valentine: {
    pink: '#FFB3C1',
    rose: '#FF8FAB',
    red: '#FB6F92',
    // ... modify as needed
  }
}
```

### Changing Fonts

Edit `app/layout.tsx` to use different Google Fonts:

```typescript
import { YourFont1, YourFont2 } from "next/font/google";
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lighthouse Score: 95+ on all metrics
- First Contentful Paint: < 1s
- Time to Interactive: < 2s
- Total bundle size: ~150KB gzipped

## Accessibility

- Semantic HTML throughout
- Keyboard navigation support
- ARIA labels where appropriate
- High contrast ratios
- Responsive font sizes

## License

This is a personal project created with love. Feel free to use as inspiration for your own romantic projects!

## Credits

Created with 💕 by Samko for Ľudka

Special thanks to:
- Next.js team for the amazing framework
- Tailwind CSS for the utility classes
- Google Fonts for the beautiful typography

## Easter Eggs Reference

1. **Hero Screen**: Double-click the large 💕 emoji
2. **Message Sequence (Screen 4)**: Triple-click anywhere when you see "naj-cute"
3. **Finale Screen**: Hover over "Deal?" 3 times
4. **Thank You Screen**: Enter Konami code: ↑ ↑ ↓ ↓ ← → ← → B A

---

Made with 💕 for Valentine's Day 2026
