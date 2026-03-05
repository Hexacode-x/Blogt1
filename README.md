# Ezyseva - Premium Editorial Platform

A modern, visually stunning editorial/blog platform with glassmorphism design, animated backgrounds, and interactive features.

![Preview](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **Glassmorphism Design** - Beautiful frosted glass effects with backdrop blur
- **Animated Background** - Gradient shifts and floating orbs
- **Responsive Layout** - Fully responsive for all screen sizes
- **Article Management** - Dynamic article grid with category filtering
- **Search Functionality** - Real-time search with keyboard shortcut (Ctrl/Cmd+K)
- **Article Modal** - Slide-in panel for reading articles
- **Author Profiles** - Featured authors section with stats
- **Newsletter Subscription** - Email subscription form
- **Scroll Progress Indicator** - Visual reading progress bar
- **Toast Notifications** - Interactive feedback for user actions
- **Keyboard Shortcuts** - Escape to close modals, Ctrl+K for search

## 📁 Project Structure

```
IMGPDF/
├── index.html      # Main HTML structure
├── styles.css      # All CSS styles and animations
├── script.js       # JavaScript logic and data
└── README.md       # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A local web server (e.g., Ampps, XAMPP, Live Server)
- Modern web browser with JavaScript enabled

### Installation

1. Clone or download this repository
2. Place the files in your web server directory (e.g., `Ampps/www/IMGPDF/`)
3. Start your local server
4. Open `http://localhost/IMGPDF/` in your browser

### Quick Start with Live Server

```bash
# If you have VS Code Live Server extension
# Right-click index.html and select "Open with Live Server"
```

## 🎨 Customization

### Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary: #6366f1;      /* Primary brand color */
    --accent: #ec4899;       /* Accent color */
    --success: #10b981;      /* Success state color */
    --warning: #f59e0b;      /* Warning state color */
}
```

### Content

Modify the `posts` and `authors` arrays in `script.js` to add your own content:

```javascript
const posts = [
    {
        id: 1,
        title: "Your Article Title",
        excerpt: "Brief description...",
        category: "Technology",
        author: "Author Name",
        // ... other properties
    }
];
```

### Fonts

The project uses fonts from fonts.cdnfonts.com. To change fonts, update the `<link>` tags in `index.html` and the corresponding CSS in `styles.css`.

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **Tailwind CSS** (CDN) - Utility-first CSS framework
- **Custom CSS** - Glassmorphism effects, animations
- **Vanilla JavaScript** - No framework dependencies
- **DiceBear API** - Avatar generation
- **Google Fonts** - Inter, Playfair Display, Outfit

## 📱 Browser Support

| Browser | Version |
|---------|---------|
| Chrome  | Latest  |
| Firefox | Latest  |
| Safari  | Latest  |
| Edge    | Latest  |

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + K` | Open search |
| `Escape` | Close modal/search |

## 📝 API Integration

The project uses an `imageGen()` function for dynamic image generation. If this function is not available in your environment, fallback placeholder images with gradient backgrounds will be used automatically.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Hexacode** © 2026

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/)
- [DiceBear Avatars](https://dicebear.com/)
- [Google Fonts](https://fonts.google.com/)

---

<p align="center">Made with ❤️ by Hexacode</p>
