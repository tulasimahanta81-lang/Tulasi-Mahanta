# Netflix Clone

A stunning Netflix-inspired homepage built with React and Vite. This project features a modern, responsive design with smooth animations and interactive components.

## 🎯 Features

- **Responsive Header**: Fixed navigation bar with scroll effect
- **Hero Banner**: Eye-catching featured content section with action buttons
- **Movie Rows**: Horizontally scrollable movie categories with navigation arrows
- **Interactive Cards**: Movie cards with hover effects showing detailed information
- **Smooth Animations**: Fade-in effects and smooth transitions throughout
- **Modern Design**: Netflix-inspired dark theme with vibrant accents

## 🚀 Technologies Used

- **React 18.2** - UI library
- **Vite 5.2** - Build tool and dev server
- **CSS3** - Styling with modern features (Grid, Flexbox, Animations)
- **Unsplash** - High-quality placeholder images

## 📁 Project Structure

```
netflix-clone/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── Header.jsx      # Navigation header
│   │   ├── Hero.jsx        # Hero banner section
│   │   ├── MovieRow.jsx    # Scrollable movie row
│   │   └── MovieCard.jsx   # Individual movie card
│   ├── data/
│   │   └── movies.js       # Mock movie data
│   ├── styles/             # CSS files
│   │   ├── index.css       # Global styles
│   │   ├── App.css         # App layout styles
│   │   ├── Header.css      # Header styles
│   │   ├── Hero.css        # Hero section styles
│   │   ├── MovieRow.css    # Movie row styles
│   │   └── MovieCard.css   # Movie card styles
│   ├── App.jsx             # Main App component
│   └── main.jsx            # Application entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🛠️ Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

## 🎬 Running the Project

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

3. **Build for production** (optional):
   ```bash
   npm run build
   ```

4. **Preview production build** (optional):
   ```bash
   npm run preview
   ```

## 🎨 Key Components

### Header
- Fixed navigation bar with Netflix logo
- Navigation links (Home, TV Shows, Movies, etc.)
- Search and profile icons
- Scroll-triggered background effect

### Hero
- Large featured content banner
- Play and More Info buttons
- Gradient overlay for better text readability
- Fade-in animations

### MovieRow
- Horizontally scrollable movie list
- Left/right navigation arrows
- Multiple category rows
- Smooth scroll behavior

### MovieCard
- Hover effect with scale animation
- Detailed info overlay on hover
- Play, add to list, and more options buttons
- Match percentage and rating display

## 🎯 Features Breakdown

### Responsive Design
- Mobile-friendly layout
- Adaptive font sizes
- Touch-friendly navigation
- Optimized for various screen sizes

### Animations
- Fade-in effects on hero content
- Scale animations on movie cards
- Smooth transitions on hover states
- Scroll-triggered header background

### User Experience
- Smooth horizontal scrolling
- Intuitive navigation arrows
- Visual feedback on interactions
- Clean, modern interface

## 📝 Customization

### Adding More Movies
Edit `src/data/movies.js` to add more categories or movies:

```javascript
{
  title: "Your Category",
  movies: [
    {
      title: "Movie Title",
      image: "image-url",
      match: 95,
      rating: "TV-MA",
      genres: ["Genre1", "Genre2"]
    }
  ]
}
```

### Changing Colors
Main colors are defined in CSS files:
- Netflix Red: `#e50914`
- Background: `#141414`
- Text: `#fff`, `#e5e5e5`

### Modifying Layout
- Adjust spacing in component CSS files
- Change breakpoints in media queries
- Customize animations in respective CSS files

## 🌟 Future Enhancements

- [ ] Add video playback functionality
- [ ] Implement user authentication
- [ ] Create detailed movie/show pages
- [ ] Add search functionality
- [ ] Integrate with a real movie API (TMDB)
- [ ] Add "My List" functionality
- [ ] Implement user profiles
- [ ] Add continue watching section

## 📄 License

This project is for educational purposes only. Netflix and its logo are trademarks of Netflix, Inc.

## 🙏 Acknowledgments

- Design inspired by Netflix
- Images from Unsplash
- Built with React and Vite

---

**Note**: This is a frontend clone for learning purposes. It does not include backend functionality or actual streaming capabilities.
