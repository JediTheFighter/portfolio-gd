# Portfolio - Gurudas A P

A Matrix-themed portfolio website built with React and Vite, showcasing professional experience, projects, skills, and education.

## Recent Updates (January 2025)

✨ **Major Improvements:**
- **Profile Image Optimization**: Reduced image size by 60% for better content-to-image ratio
- **Enhanced Project Descriptions**: Added detailed, professional descriptions for all projects
- **Project Duration Display**: Automatic calculation and display of project timelines
- **Improved Tech Stack Visualization**: Quick preview tags and organized technical details
- **Better Information Architecture**: Progressive disclosure pattern with expandable details

📄 See [CHANGES.md](./CHANGES.md) for detailed changelog and [VISUAL_CHANGES.md](./VISUAL_CHANGES.md) for visual comparisons.

## Features

- Matrix-inspired geeky design with terminal aesthetics
- Animated Matrix rain background
- Responsive layout
- Smooth scrolling navigation
- Dynamic content loaded from resume JSON
- Terminal-style components with glowing effects
- Hover animations and transitions

## Tech Stack

- React 19
- Vite 7
- CSS3 with custom animations
- GitHub Pages for hosting
- Responsive design with mobile-first approach

## Getting Started

### Prerequisites

- Node.js (v18.20.4 or higher)
- npm

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run development server
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

```bash
# Build for production
npm run build
```

### Preview Production Build

```bash
# Preview the production build locally
npm run preview
```

## Deployment to GitHub Pages

### Step 1: Create GitHub Repository

1. Go to GitHub and create a new repository named `portfolio-gd`
2. Do NOT initialize with README, .gitignore, or license

### Step 2: Initialize Git and Push

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Matrix-themed portfolio"

# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/JediTheFighter/portfolio-gd.git

# Push to main branch
git branch -M main
git push -u origin main
```

### Step 3: Deploy to GitHub Pages

```bash
# Deploy to GitHub Pages
npm run deploy
```

This command will:
1. Build your project
2. Deploy the `dist` folder to the `gh-pages` branch
3. Your site will be available at: `https://JediTheFighter.github.io/portfolio-gd/`

### Step 4: Configure GitHub Pages

1. Go to your repository on GitHub
2. Navigate to Settings → Pages
3. Under "Source", select "Deploy from a branch"
4. Select branch: `gh-pages` and folder: `/ (root)`
5. Click Save

Your portfolio will be live at: `https://JediTheFighter.github.io/portfolio-gd/`

## Project Structure

```
portfolio-gd/
├── src/
│   ├── components/
│   │   ├── MatrixRain.jsx     # Animated Matrix background
│   │   ├── Hero.jsx            # Landing section
│   │   ├── Work.jsx            # Work experience
│   │   ├── Projects.jsx        # Projects showcase
│   │   ├── Skills.jsx          # Skills section
│   │   ├── Education.jsx       # Education & certificates
│   │   └── Contact.jsx         # Contact section
│   ├── data/
│   │   └── resume.json         # Resume data
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # App styles
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## Customization

To customize the portfolio with your own data:

1. Edit `src/data/resume.json` with your information
2. Update the `base` path in `vite.config.js` if your repository name is different
3. Modify colors in `src/index.css` under `:root` variables
4. Adjust the Matrix rain effect in `src/components/MatrixRain.jsx`
5. Update project descriptions in `src/components/Projects.jsx` under `getEnhancedDescription()`

### Key Customization Points

- **Profile Image Size**: Adjust `max-width` and `max-height` in `src/components/Hero.css` (`.hero-image-container`)
- **Grid Layout**: Modify `grid-template-columns` in `src/components/Hero.css` (`.hero-content`)
- **Project Details**: Edit enhanced descriptions in `src/components/Projects.jsx`
- **Color Theme**: Update CSS variables in `src/index.css`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to GitHub Pages

## License

ISC

## Author

Gurudas A P - Senior Mobile Developer

## Acknowledgments

- Matrix movie for the design inspiration
- React and Vite communities
