# Gaurav Manchanda - Portfolio Website

A modern, techy engineer-style portfolio website built with React, Vite, and Tailwind CSS.

![Portfolio Preview](https://via.placeholder.com/800x400/1f2937/60a5fa?text=Portfolio+Website)

## 🚀 Features

- **Modern Design**: Clean, techy engineer-style interface
- **Responsive**: Fully responsive design that works on all devices
- **Fast Performance**: Built with Vite for optimal performance
- **Smooth Animations**: CSS transitions and hover effects
- **Contact Form**: Interactive contact form
- **Skills Showcase**: Organized display of technical skills
- **Project Portfolio**: Featured projects with descriptions and links

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v3
- **Deployment**: GitHub Pages
- **CI/CD**: GitHub Actions

## 📋 Sections

1. **Hero Section** - Introduction with call-to-action buttons
2. **Skills** - Technical skills organized by category
3. **Projects** - Featured projects with technologies used
4. **Contact** - Contact form and information

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
portfolio-website/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment
├── public/
│   └── vite.svg
├── src/
│   ├── components/             # React components (if using modular approach)
│   ├── App.jsx                 # Main App component
│   ├── index.css              # Global styles with Tailwind
│   └── main.jsx               # Entry point
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js          # PostCSS configuration
├── tailwind.config.js         # Tailwind CSS configuration
└── vite.config.js             # Vite configuration
```

## 🏗️ Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 🌐 Deployment

### GitHub Pages (Recommended)

1. Push your code to GitHub
2. Go to repository Settings > Pages
3. Select "GitHub Actions" as source
4. The workflow will automatically deploy on push to main branch

### Other Platforms

- **Vercel**: Import your GitHub repository
- **Netlify**: Connect your GitHub repository or drag & drop the `dist/` folder
- **Surge.sh**: `npm install -g surge && surge dist/`

## ⚙️ Configuration

### Customizing the Portfolio

1. **Personal Information**: Update the content in `src/App.jsx`
2. **Colors**: Modify the color scheme in `tailwind.config.js`
3. **Projects**: Update the projects array with your own projects
4. **Skills**: Modify the skills sections with your technologies
5. **Contact Info**: Update contact information and social links

### Vite Configuration

The `vite.config.js` is configured for GitHub Pages deployment. Update the `base` path if deploying elsewhere:

```js
export default defineConfig({
  base: '/your-repo-name/', // Change this for your repository
  // ... other config
})
```

## 🎨 Customization Tips

- **Colors**: The project uses a blue/green color scheme. Modify in `tailwind.config.js`
- **Fonts**: Currently uses system fonts. Add Google Fonts in `index.html` if needed
- **Animations**: Add more CSS animations in `index.css`
- **Content**: Update all personal information, projects, and skills

## 🚀 Live Demo

[View Live Portfolio](https://yourusername.github.io/portfolio-website/)

## 📸 Screenshots

### Desktop View
![Desktop](https://via.placeholder.com/800x500/1f2937/60a5fa?text=Desktop+View)

### Mobile View
![Mobile](https://via.placeholder.com/400x600/1f2937/60a5fa?text=Mobile+View)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Gaurav Manchanda**
- GitHub: [@gauravmanchanda](https://github.com/gauravmanchanda)
- LinkedIn: [gauravmanchanda](https://linkedin.com/in/gauravmanchanda)
- Email: gaurav@example.com

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Powered by [Vite](https://vitejs.dev/)
- Deployed on [GitHub Pages](https://pages.github.com/)
