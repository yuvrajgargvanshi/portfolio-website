# 🌟 Modern Portfolio Website

A stunning, modern portfolio website featuring **3D animations**, **yellow/black theme**, and a fully responsive design. Built with vanilla JavaScript, Three.js, and GSAP for smooth animations.

## ✨ Features

- 🎨 **Black & Yellow Theme** - Bold and modern color scheme
- 🎭 **3D Particle Background** - Interactive Three.js animations with geometric shapes
- 📱 **Fully Responsive** - Perfect on all devices (mobile, tablet, desktop)
- ⚡ **Smooth Animations** - GSAP-powered scroll animations
- 💬 **Contact Form** - Easy-to-use contact form with mailto integration
- 🚀 **Fast & Lightweight** - No backend dependencies, pure frontend
- 📧 **WhatsApp Integration** - Direct WhatsApp contact button
- ♿ **Accessible** - ARIA labels and semantic HTML

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and animations
- **JavaScript ES6+** - Vanilla JS for interactivity
- **Three.js** - 3D graphics and particle system
- **GSAP** - Professional-grade animations
- **Google Fonts** - Poppins & Space Grotesk typography

## 📁 Project Structure

```
portfoliowebsite/
├── public/
│   ├── index.html              # Main HTML file
│   ├── css/
│   │   └── styles.css          # All styles (1960+ lines)
│   ├── js/
│   │   ├── main.js             # Main functionality
│   │   ├── data.js             # Portfolio data
│   │   └── animations.js       # 3D & scroll animations
│   └── assets/
│       ├── images/             # Your images here
│       └── fonts/              # Custom fonts (if needed)
├── package.json                # Project metadata
├── README.md                   # This file
└── .gitignore                  # Git ignore rules
```

## 🚀 Quick Start

### Option 1: Open Directly (Simplest)

1. Navigate to the `public` folder
2. Double-click `index.html` to open in your browser
3. That's it! No installation needed.

### Option 2: Use Live Server (Recommended for Development)

1. Install the **Live Server** extension in VS Code
2. Right-click on `public/index.html`
3. Select "Open with Live Server"
4. Your portfolio will open with hot-reload enabled

### Option 3: Use Python HTTP Server

```bash
# Navigate to the public directory
cd public

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Open browser to http://localhost:8000
```

### Option 4: Use Node.js HTTP Server

```bash
# Install http-server globally
npm install -g http-server

# Navigate to public directory
cd public

# Start server
http-server -p 8000

# Open browser to http://localhost:8000
```

## 📝 Customization Guide

### 1. Update Your Information

Edit `public/js/data.js` to add your personal information:

```javascript
const portfolioData = {
    // Personal Info
    name: 'Your Name',
    title: 'Your Title',
    subtitle: 'Your Subtitle',
    
    // Skills
    skills: { /* Add your skills */ },
    
    // Projects
    projects: [ /* Add your projects */ ],
    
    // Experience
    experience: { /* Add your experience */ },
    
    // Testimonials
    testimonials: [ /* Add testimonials */ ],
    
    // Contact Info
    contact: {
        email: 'your@email.com',
        phone: '+1234567890',
        location: 'Your City, Country',
        whatsapp: '1234567890'
    }
};
```

### 2. Add Your Images

Place your images in `public/assets/images/` and update the paths in `data.js`.

### 3. Customize Colors (Optional)

Edit `public/css/styles.css` - the color variables are at the top:

```css
:root {
    --bg-primary: #000000;           /* Main background */
    --accent-primary: #ffd700;       /* Primary yellow */
    --accent-secondary: #ffed4e;     /* Secondary yellow */
    --text-primary: #ffffff;         /* White text */
    /* ... more colors */
}
```

### 4. Adjust Animations

Edit `public/js/animations.js` to modify:
- Particle count (line 18)
- Animation speeds
- 3D object types and colors
- Scroll animation effects

## 🌐 Deployment

### Deploy to GitHub Pages

1. Create a new repository on GitHub
2. Push your code:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

3. Go to repository Settings → Pages
4. Select branch: `main`
5. Select folder: `/` (root)
6. Click Save
7. Your site will be live at: `https://yourusername.github.io/your-repo/public/`

**Note:** You may need to update the GitHub Pages settings to point to the `/public` folder or move the contents of `/public` to the root directory.

### Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Deploy manually"
3. Drag and drop the `public` folder
4. Your site is live instantly!

**Or use Netlify CLI:**
```bash
npm install -g netlify-cli
cd public
netlify deploy --prod
```

### Deploy to Vercel

1. Install Vercel CLI: `npm install -g vercel`
2. Navigate to project root: `cd portfoliowebsite`
3. Run: `vercel`
4. Follow the prompts
5. Set the public directory to `public` when asked

**Or use Vercel website:**
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Set the "Root Directory" to `public`
- Click Deploy

### Deploy to Cloudflare Pages

1. Go to [Cloudflare Pages](https://pages.cloudflare.com)
2. Connect your GitHub repository
3. Set build output directory to `public`
4. Deploy!

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 not supported (uses modern JavaScript features)

## 🎨 Color Theme

Current theme: **Black & Yellow**
- Background: Pure black (`#000000`)
- Accent: Gold yellow (`#ffd700`)
- Text: White (`#ffffff`)

## 🐛 Troubleshooting

### Colors not showing correctly?

**Hard refresh your browser:**
- Windows/Linux: `Ctrl + F5` or `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`
- Or open in incognito/private mode

### Animations not working?

1. Check browser console for errors (F12)
2. Ensure you have a stable internet connection (CDN resources)
3. Try a different browser

### Contact form not working?

The contact form uses `mailto:` which opens the default email client. Make sure:
1. You have a default email client set up
2. Your email address is correctly set in `data.js`
3. Pop-up blockers aren't preventing the mailto link

## 📄 License

MIT License - Feel free to use this for your own portfolio!

## 🙏 Credits

- **Three.js** - 3D graphics library
- **GSAP** - Animation library
- **Google Fonts** - Poppins & Space Grotesk fonts

## 💡 Tips

1. **Update regularly** - Keep your projects and experience up to date
2. **Optimize images** - Use compressed images for faster loading
3. **Test on mobile** - Most visitors will view on mobile devices
4. **Add analytics** - Consider adding Google Analytics to track visitors
5. **SEO** - Update meta tags in `index.html` for better search visibility

## 📞 Support

If you encounter any issues or need help customizing the website, feel free to:
- Check the code comments for guidance
- Open an issue on GitHub
- Refer to the documentation of Three.js and GSAP

---

**Made with ❤️ and lots of ☕**

*Happy coding! 🚀*
