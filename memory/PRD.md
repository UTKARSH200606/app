# Valentine's Day Special Website - Product Requirements Document

## Original Problem Statement
Build a Valentine's special website with:
- Fun and playful design (bright colors, vibrant)
- Classic romantic theme (soft pinks, reds, warm tones)
- Gift recommendation/showcase
- Interactive elements (animations, heart effects, confetti)
- Target audience: Girlfriend
- No AI features needed

## User Personas
**Primary User**: Person wanting to create a fun, romantic Valentine's experience for their girlfriend
- Wants engaging, interactive content
- Values romantic and playful design
- Looking for gift inspiration and recommendations
- Wants to make Valentine's Day special

## Core Requirements (Static)
1. **Home/Landing Page**
   - Fun "Will you be my Valentine?" interactive proposal
   - Romantic welcome message
   - Heart animations on click
   - Rotating love quotes
   - Call-to-action to browse gifts

2. **Gift Showcase**
   - Curated gift recommendations across categories
   - Beautiful images and descriptions
   - Price ranges for each gift
   - "Why it's special" explanations
   - Category filtering (Romantic, Personalized, Experiences, Sweet Treats)
   - Favorite/wishlist functionality

3. **Design & Interactive Elements**
   - Vibrant romantic color scheme (pinks, reds, warm tones)
   - Heart animations throughout
   - Smooth transitions and hover effects
   - Responsive design

## What's Been Implemented (Dec 6, 2025)

### Frontend (Completed)
✅ **Valentine's Proposal** (`/app/frontend/src/components/Home.jsx`)
   - Fun "Will you be my Valentine?" interactive prompt
   - "No" button that runs away when hovered/clicked
   - Sad messages that appear when trying to click "No" ("You're breaking my heart...", "I'll be so lonely...", etc.)
   - "Yes" button that grows bigger with each "No" attempt
   - Counter showing number of "No" attempts (with funny message after 3 attempts)
   - Hearts celebration animation when "Yes" is clicked
   - Seamless transition to main page after accepting

✅ **Home Page** (`/app/frontend/src/components/Home.jsx`)
   - Romantic hero section with gradient background
   - Interactive heart animations on click
   - Rotating love quotes carousel
   - Call-to-action button to browse gifts
   - Background decorative hearts

✅ **Gift Showcase** (`/app/frontend/src/components/Gifts.jsx`)
   - 12 curated gift recommendations across 4 categories
   - Beautiful gift cards with images from Unsplash
   - Category filtering: All Gifts, Romantic Gifts, Personalized, Experiences, Sweet Treats
   - Each gift includes:
     * High-quality image
     * Title and description
     * Price range
     * "Why it's special" section
     * Category badge
   - Interactive favorite/heart functionality
   - Favorites counter showing selected gifts
   - Hover effects on gift cards (scale, shadow)
   - Back to home navigation

✅ **Mock Data** (`/app/frontend/src/mock.js`)
   - 4 gift categories with icons
   - 12 detailed gift items including:
     * Eternal Rose in Glass ($30-$50)
     * Romantic Candle Set ($25-$40)
     * Custom Star Map ($40-$70)
     * Engraved Jewelry ($50-$150)
     * Spa Day for Two ($150-$300)
     * Artisan Chocolate Box ($25-$50)
     * And more...
   - Love quotes collection

✅ **Styling & Animations**
   - Custom CSS animations (float-up, fade-in, scale-in)
   - Gradient backgrounds (pink, red, rose tones)
   - Smooth transitions for all interactive elements
   - Card hover effects with scale and shadow
   - Responsive design for mobile and desktop

### Technical Stack
- **Frontend**: React 19, React Router
- **UI Components**: Shadcn/ui (Button, Card, Badge)
- **Icons**: Lucide React (Heart, Gift, Sparkles, Calendar, Cake, etc.)
- **Images**: Unsplash API integration
- **Styling**: Tailwind CSS with custom theme

## Architecture
- **Single Page Application** with React Router
- **Two main routes**: 
  - `/` - Home page with Valentine's proposal
  - `/gifts` - Gift showcase with filtering
- **Mock data driven** - All content customizable through mock.js
- **No backend required** - Pure frontend application

## Prioritized Backlog

### P0 Features (Completed)
✅ Interactive Valentine's landing page with funny Yes/No
✅ Gift showcase with 12 curated recommendations
✅ Category filtering system
✅ Favorite/wishlist functionality
✅ Heart animations and effects
✅ Responsive design

### P1 Features (Future Enhancements)
- [ ] Add more gift items (expand to 30+ gifts)
- [ ] Price range filtering
- [ ] Sort by price (low to high, high to low)
- [ ] Search functionality for gifts
- [ ] Share gift wishlist via link
- [ ] Print/PDF gift list generator
- [ ] Add video previews for experience gifts

### P2 Features (Nice to Have)
- [ ] Backend to save favorite gifts
- [ ] User accounts for multiple wishlists
- [ ] Gift comparison feature
- [ ] Reviews and ratings for gifts
- [ ] Link to actual purchase pages
- [ ] Gift reminder calendar
- [ ] Budget calculator

## Next Tasks
1. **Customization**: Add more gift items to mock.js
2. **Enhancement Options**:
   - Add localStorage to remember favorites
   - Create shareable wishlist feature
   - Add more categories (Tech Gifts, DIY Gifts, etc.)
3. **Testing**: Share with girlfriend and get feedback!

## Notes
- All gift items can be easily customized by editing `/app/frontend/src/mock.js`
- Images are from Unsplash for high quality visuals
- Color scheme uses romantic pinks, reds, and warm tones as requested
- No backend needed - fully functional frontend-only application
- Favorites are stored in component state (can be upgraded to localStorage)
