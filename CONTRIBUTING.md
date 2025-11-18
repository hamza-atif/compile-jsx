# 🤝 Contributing to Compile JSX

First off, thank you for considering contributing to Compile JSX! It's people like you that make this project such a great tool.

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [How Can I Contribute?](#how-can-i-contribute)
3. [Development Setup](#development-setup)
4. [Pull Request Process](#pull-request-process)
5. [Coding Guidelines](#coding-guidelines)
6. [Commit Messages](#commit-messages)

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

### Our Standards

- Be respectful and inclusive
- Welcome newcomers warmly
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates.

**Good Bug Report Contains:**
- Clear, descriptive title
- Detailed steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (OS, browser, Node version)
- Code samples if relevant

**Template:**
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g., macOS 13.0]
- Browser: [e.g., Chrome 119]
- Node Version: [e.g., 18.17.0]
- App Version: [e.g., 1.0.0]
```

### 💡 Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues.

**Good Enhancement Suggestion Contains:**
- Clear, descriptive title
- Detailed explanation of the feature
- Why this enhancement would be useful
- Possible implementation approaches
- Examples from other projects (if applicable)

### 🔧 Your First Code Contribution

Unsure where to begin? Look for issues tagged with:
- `good first issue` - Good for newcomers
- `help wanted` - Need community help
- `beginner friendly` - Easy to get started

### 📝 Pull Requests

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Development Setup

### Prerequisites

- Node.js v18+
- npm or yarn
- Git

### Setup Steps

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR_USERNAME/compile-jsx.git
   cd compile-jsx
   ```

2. **Add Upstream Remote**
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/compile-jsx.git
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Create Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

## Pull Request Process

### Before Submitting

- [ ] Code follows the project's style guidelines
- [ ] Self-review of your own code
- [ ] Commented complex code sections
- [ ] Updated documentation if needed
- [ ] No new warnings or errors
- [ ] Tested on different browsers (Chrome, Firefox, Safari)
- [ ] Tested on mobile/responsive view

### Submitting

1. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

2. **Sync with Upstream**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

3. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

4. **Create Pull Request**
   - Go to GitHub repository
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template
   - Submit!

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe how you tested your changes

## Screenshots
If applicable, add screenshots

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code
- [ ] My changes generate no new warnings
- [ ] I have tested on multiple browsers
```

## Coding Guidelines

### JavaScript/JSX Style

- Use functional components with hooks
- Use meaningful variable and function names
- Keep functions small and focused
- Use ES6+ features (arrow functions, destructuring, etc.)
- Avoid inline styles (use Tailwind classes)
- Use async/await instead of promises
- Handle errors appropriately

**Good Example:**
```javascript
// Good: Clear, descriptive, uses modern syntax
const handleSaveProject = async () => {
  try {
    const success = await saveProject({ html, css, js });
    if (success) {
      showNotification('Project saved successfully!');
    }
  } catch (error) {
    console.error('Save failed:', error);
    showNotification('Failed to save project', 'error');
  }
};
```

**Bad Example:**
```javascript
// Bad: Unclear name, no error handling
function save() {
  saveProject({ html, css, js });
}
```

### React Guidelines

- One component per file
- Use PropTypes or TypeScript for type checking
- Destructure props in function parameters
- Use custom hooks for reusable logic
- Memoize expensive computations with `useMemo`
- Memoize callbacks with `useCallback`

**Good Example:**
```javascript
const Editor = ({ language, value, onChange, theme = 'dark' }) => {
  const languageExtension = useMemo(() => getLanguageExtension(language), [language]);
  
  const handleChange = useCallback((newValue) => {
    onChange(newValue);
  }, [onChange]);
  
  return (
    <CodeMirror
      value={value}
      extensions={languageExtension}
      onChange={handleChange}
    />
  );
};
```

### CSS/Tailwind Guidelines

- Use Tailwind utility classes primarily
- Group related utilities together
- Use custom CSS only when necessary
- Keep custom CSS in component-specific files or App.css
- Use CSS variables for theme colors

**Good Example:**
```jsx
<button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
  Save
</button>
```

### File Organization

```
src/
├── components/       # React components
│   ├── Editor.jsx
│   └── Preview.jsx
├── hooks/           # Custom hooks
│   └── useDebounce.js
├── utils/           # Utility functions
│   └── compiler.js
├── App.jsx          # Main app
└── main.jsx         # Entry point
```

### Naming Conventions

- **Components**: PascalCase (e.g., `Editor.jsx`, `Preview.jsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useDebounce.js`)
- **Utils**: camelCase (e.g., `compiler.js`, `storage.js`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `DEFAULT_HTML`)
- **Functions**: camelCase (e.g., `compileCode`, `handleSave`)

## Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/).

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding tests
- `chore`: Maintenance tasks

### Examples

```bash
# Good commits
feat(editor): add syntax highlighting for TypeScript
fix(preview): resolve iframe sandbox security issue
docs(readme): update installation instructions
style(app): format code with Prettier
refactor(compiler): optimize code compilation logic
perf(editor): improve debounce performance
chore(deps): update dependencies to latest versions

# Bad commits
update stuff
fix bug
changes
wip
```

### Writing Good Commits

**Do:**
- Use imperative mood ("add" not "added")
- Keep first line under 72 characters
- Be specific about what changed
- Reference issues when applicable

**Don't:**
- Use vague descriptions
- Commit unrelated changes together
- Forget to test before committing

## Testing Guidelines

### Manual Testing Checklist

- [ ] All editors work correctly
- [ ] Live preview updates
- [ ] Save/load functionality works
- [ ] Download features work
- [ ] Theme toggle works
- [ ] Responsive design works
- [ ] Keyboard shortcuts work
- [ ] No console errors
- [ ] Works in Chrome, Firefox, Safari
- [ ] Works on mobile devices

### Testing New Features

When adding a new feature:

1. Test the happy path
2. Test edge cases
3. Test error handling
4. Test on different browsers
5. Test on different screen sizes
6. Test with keyboard navigation
7. Test with screen reader (if applicable)

## Documentation

### When to Update Docs

- Adding new features
- Changing existing behavior
- Adding dependencies
- Changing configuration
- Adding keyboard shortcuts
- Changing API

### What to Document

- README.md - High-level overview
- SETUP.md - Installation and deployment
- Code comments - Complex logic
- JSDoc - Function parameters and returns

## Questions?

Feel free to:
- Open an issue with the `question` label
- Reach out on discussions
- Contact the maintainers

## Recognition

Contributors will be:
- Listed in the README
- Thanked in release notes
- Given credit in commit history

Thank you for contributing! 🎉

