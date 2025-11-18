# 🚀 Compile JSX

A modern, production-ready online code editor for HTML, CSS, and JavaScript - similar to CodePen or JSFiddle. Built with React, Vite, and CodeMirror 6.

![Compile JSX](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### 🎨 Editor Features
- **Three Code Editors**: Separate editors for HTML, CSS, and JavaScript with syntax highlighting
- **Live Preview**: Real-time output in a sandboxed iframe
- **Auto-Compile**: Automatic compilation with debouncing (500ms) for optimal performance
- **Manual Run**: Execute code manually with the Run button or `Ctrl/Cmd + Enter`
- **Error Handling**: Graceful JavaScript error handling with user-friendly error display
- **Modern Code Editor**: Powered by CodeMirror 6 with **full ES6+ support**
- **ES6+ JavaScript**: Complete support for modern JavaScript features including:
  - ES6 Modules (import/export)
  - Arrow functions, const/let, destructuring
  - Classes, async/await, Promises
  - Template literals, spread/rest operators
  - Dynamic imports and all modern JS features

### 💾 Project Management
- **LocalStorage Integration**: Auto-save and manual save/load functionality
- **Download HTML**: Export your compiled project as a single HTML file
- **Download ZIP**: Export project as separate HTML, CSS, and JS files with README
- **Reset Template**: Restore default starter template with one click
- **Project Metadata**: Timestamp tracking for saved projects

### 🎯 User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between dark and light modes (preference saved)
- **Keyboard Shortcuts**: 
  - `Ctrl/Cmd + Enter` - Run code
  - `Ctrl/Cmd + S` - Save project
- **Fullscreen Preview**: View your output in fullscreen mode
- **Auto-run Toggle**: Enable/disable automatic compilation
- **Clean UI**: Professional, minimal, developer-friendly interface

### 🔒 Security
- **Sandboxed Execution**: JavaScript runs in a sandboxed iframe with `allow-scripts`
- **No `eval()`**: Safe code execution without direct eval
- **Error Boundaries**: Comprehensive error handling and display

## 📦 Tech Stack

- **Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Code Editor**: CodeMirror 6 via `@uiw/react-codemirror`
- **Styling**: TailwindCSS 3.4.0
- **Icons**: Lucide React
- **File Export**: JSZip
- **Language**: JavaScript (ES6+)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/compile-jsx.git
   cd compile-jsx
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   - Navigate to `http://localhost:3000`
   - The app should open automatically

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
compile-jsx/
├── public/               # Static assets
├── src/
│   ├── components/       # React components
│   │   ├── Editor.jsx    # Code editor component
│   │   ├── Preview.jsx   # Preview iframe component
│   │   ├── Header.jsx    # App header with logo and theme toggle
│   │   └── Controls.jsx  # Control buttons (run, save, download, etc.)
│   ├── hooks/           # Custom React hooks
│   │   ├── useDebounce.js      # Debouncing hook
│   │   └── useLocalStorage.js  # LocalStorage hook
│   ├── utils/           # Utility functions
│   │   ├── compiler.js   # Code compilation logic
│   │   ├── storage.js    # LocalStorage operations
│   │   └── download.js   # File download utilities
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles and Tailwind imports
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── README.md            # This file
```

## 🎯 Usage

### Writing Code

1. **HTML Editor**: Write your HTML structure (without `<html>`, `<head>`, or `<body>` tags)
2. **CSS Editor**: Write your styles (will be injected into a `<style>` tag)
3. **JavaScript Editor**: Write your JavaScript code with **full ES6+ support**:
   - Use arrow functions: `const fn = () => {}`
   - Use classes: `class MyClass {}`
   - Use async/await: `async function fetchData() {}`
   - Use destructuring: `const {a, b} = obj`
   - Use template literals: `` `Hello ${name}` ``
   - Use spread operator: `const arr = [...arr1, ...arr2]`
   - Use ES6 modules: `import/export` (for inline code)
   - Use dynamic imports: `await import('url')` (for external modules)

### Running Your Code

- **Auto-run Mode** (default): Code automatically compiles after 500ms of inactivity
- **Manual Mode**: Click the "Run" button or press `Ctrl/Cmd + Enter`

### Saving Your Work

- **Auto-save**: Your work is automatically saved to localStorage every 2 seconds
- **Manual Save**: Click "Save" button or press `Ctrl/Cmd + S`
- **Load**: Click "Load" to restore your last manually saved project

### Exporting Your Project

- **Download HTML**: Single file with embedded CSS and JavaScript
- **Download ZIP**: Separate HTML, CSS, and JS files ready to deploy

### Theme Switching

Click the sun/moon icon in the header to toggle between light and dark themes. Your preference is saved automatically.

## 🛠️ Configuration

### Changing Debounce Delay

In `src/hooks/useDebounce.js`, modify the default delay:

```javascript
export const useDebounce = (value, delay = 500) => {
  // Change 500 to your preferred delay in milliseconds
}
```

### Customizing Default Template

In `src/utils/compiler.js`, modify the default code:

```javascript
export const DEFAULT_HTML = `...your HTML...`;
export const DEFAULT_CSS = `...your CSS...`;
export const DEFAULT_JS = `...your JavaScript...`;
```

### Adjusting Editor Settings

In `src/components/Editor.jsx`, customize the CodeMirror `basicSetup` options:

```javascript
basicSetup={{
  lineNumbers: true,
  highlightActiveLine: true,
  // ... other options
}}
```

## 🚢 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build and deploy:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "homepage": "https://hamza-atif.github.io/compile-jsx",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## 🧪 Development

### Running ESLint

```bash
npm run lint
```

### Code Style

This project follows standard React and ES6+ conventions:
- Component-based architecture
- Functional components with hooks
- Clean, modular code organization
- Consistent naming conventions

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **CodeMirror** - Excellent code editor component
- **React** - UI library
- **Vite** - Lightning-fast build tool
- **TailwindCSS** - Utility-first CSS framework
- **Lucide Icons** - Beautiful icon set

## 📧 Support

If you have any questions or run into issues:

- Open an issue on GitHub
- Email: support@compilejsx.com
- Documentation: https://compilejsx.com/docs

## 🗺️ Roadmap

- [ ] Support for multiple files/tabs
- [ ] Collaboration features (real-time editing)
- [ ] Code snippets library
- [ ] Template gallery
- [ ] External library imports (CDN)
- [ ] Code formatting (Prettier integration)
- [ ] Console output panel
- [ ] TypeScript support
- [ ] Version control integration
- [ ] Cloud sync

## ⭐ Star History

If you find this project useful, please consider giving it a star on GitHub!

---

**Made with ❤️ by the Compile JSX Team**

[Website](compile-jsx.vercel.app) • [GitHub](https://github.com/hamza-atif/compile-jsx) 
