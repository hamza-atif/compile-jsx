import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Controls from './components/Controls';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { compileCode, DEFAULT_HTML, DEFAULT_CSS, DEFAULT_JS } from './utils/compiler';
import { saveProject, loadProject, hasAutoSave } from './utils/storage';
import { downloadHTML, downloadZIP } from './utils/download';
import { useDebounce } from './hooks/useDebounce';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

function App() {
  // Theme state
  const [theme, setTheme] = useLocalStorage('compile-jsx-theme', 'dark');
  
  // Code state
  const [html, setHtml] = useState(DEFAULT_HTML);
  const [css, setCss] = useState(DEFAULT_CSS);
  const [js, setJs] = useState(DEFAULT_JS);
  
  // Settings state
  const [autoRun, setAutoRun] = useLocalStorage('compile-jsx-autorun', true);
  const [layout, setLayout] = useState('horizontal'); // horizontal or vertical
  
  // Editor visibility state
  const [editorVisibility, setEditorVisibility] = useLocalStorage('compile-jsx-editor-visibility', {
    html: true,
    css: true,
    js: true
  });
  
  // Compiled output
  const [srcDoc, setSrcDoc] = useState('');
  
  // Debounced values for auto-compile (reduced delay for faster real-time preview)
  const debouncedHtml = useDebounce(html, 300);
  const debouncedCss = useDebounce(css, 300);
  const debouncedJs = useDebounce(js, 300);

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Load autosave on mount and compile initial code
  useEffect(() => {
    let initialHtml = DEFAULT_HTML;
    let initialCss = DEFAULT_CSS;
    let initialJs = DEFAULT_JS;

    if (hasAutoSave()) {
      const saved = loadProject(true);
      if (saved) {
        initialHtml = saved.html || DEFAULT_HTML;
        initialCss = saved.css || DEFAULT_CSS;
        initialJs = saved.js || DEFAULT_JS;
        setHtml(initialHtml);
        setCss(initialCss);
        setJs(initialJs);
      }
    }

    // Compile and show initial code immediately
    const compiled = compileCode(initialHtml, initialCss, initialJs);
    setSrcDoc(compiled);
  }, []);

  // Auto-compile when code changes (if autoRun is enabled)
  useEffect(() => {
    if (autoRun) {
      const compiled = compileCode(debouncedHtml, debouncedCss, debouncedJs);
      setSrcDoc(compiled);
    }
  }, [debouncedHtml, debouncedCss, debouncedJs, autoRun]);

  // Auto-save to localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      saveProject({ html, css, js }, true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [html, css, js]);

  // Manual run
  const handleRun = useCallback(() => {
    const compiled = compileCode(html, css, js);
    setSrcDoc(compiled);
  }, [html, css, js]);

  // Reset to default template
  const handleReset = useCallback(() => {
    if (confirm('Are you sure you want to reset to the default template? This will discard your current work.')) {
      setHtml(DEFAULT_HTML);
      setCss(DEFAULT_CSS);
      setJs(DEFAULT_JS);
    }
  }, []);

  // Save project
  const handleSave = useCallback(() => {
    const success = saveProject({ html, css, js }, false);
    if (success) {
      alert('Project saved successfully!');
    } else {
      alert('Failed to save project. Please try again.');
    }
  }, [html, css, js]);

  // Load project
  const handleLoad = useCallback(() => {
    const saved = loadProject(false);
    if (saved) {
      setHtml(saved.html || DEFAULT_HTML);
      setCss(saved.css || DEFAULT_CSS);
      setJs(saved.js || DEFAULT_JS);
      alert(`Project loaded! Last saved: ${new Date(saved.timestamp).toLocaleString()}`);
    } else {
      alert('No saved project found.');
    }
  }, []);

  // Download HTML file
  const handleDownloadHTML = useCallback(() => {
    downloadHTML(html, css, js);
  }, [html, css, js]);

  // Download ZIP
  const handleDownloadZip = useCallback(async () => {
    try {
      await downloadZIP(html, css, js);
    } catch (error) {
      alert('Failed to download ZIP file. Please try again.');
    }
  }, [html, css, js]);

  // Theme toggle
  const handleThemeToggle = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, [setTheme]);

  // Toggle editor visibility
  const toggleEditorVisibility = useCallback((editor) => {
    setEditorVisibility(prev => {
      const newVisibility = { ...prev, [editor]: !prev[editor] };
      // Ensure at least one editor is visible
      const visibleCount = Object.values(newVisibility).filter(v => v).length;
      if (visibleCount === 0) {
        // If all are hidden, show the one being toggled
        return { ...prev, [editor]: true };
      }
      return newVisibility;
    });
  }, [setEditorVisibility]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Cmd/Ctrl + Enter to run
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
      
      // Cmd/Ctrl + S to save
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleRun, handleSave]);

  return (
    <div className={`app min-h-screen flex flex-col ${
      theme === 'dark' ? 'bg-dark-bg' : 'bg-light-bg'
    }`}>
      {/* Header */}
      <Header theme={theme} onThemeToggle={handleThemeToggle} />
      
      {/* Controls */}
      <Controls
        onRun={handleRun}
        onReset={handleReset}
        onSave={handleSave}
        onLoad={handleLoad}
        onDownloadHTML={handleDownloadHTML}
        onDownloadZip={handleDownloadZip}
        theme={theme}
        autoRun={autoRun}
        onAutoRunToggle={setAutoRun}
      />

      {/* Main Content Area - Side by Side Layout (Desktop) / Stacked (Mobile) */}
      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
        {/* Left Side - Editors Section */}
        <div className={`${editorVisibility.html || editorVisibility.css || editorVisibility.js ? 'w-full lg:w-1/2' : 'w-0'} flex flex-col border-b lg:border-b-0 lg:border-r border-gray-300 dark:border-dark-border overflow-hidden transition-all duration-300`}>
          {/* HTML Editor */}
          {editorVisibility.html && (
            <div className="flex-1 border-b border-gray-300 dark:border-dark-border min-h-[200px] lg:min-h-0">
              <Editor
                language="html"
                value={html}
                onChange={setHtml}
                theme={theme}
                isVisible={editorVisibility.html}
                onToggleVisibility={() => toggleEditorVisibility('html')}
                canHide={editorVisibility.css || editorVisibility.js}
              />
            </div>
          )}

          {/* CSS Editor */}
          {editorVisibility.css && (
            <div className={`flex-1 ${editorVisibility.html ? 'border-b' : ''} border-gray-300 dark:border-dark-border min-h-[200px] lg:min-h-0`}>
              <Editor
                language="css"
                value={css}
                onChange={setCss}
                theme={theme}
                isVisible={editorVisibility.css}
                onToggleVisibility={() => toggleEditorVisibility('css')}
                canHide={editorVisibility.html || editorVisibility.js}
              />
            </div>
          )}

          {/* JavaScript Editor */}
          {editorVisibility.js && (
            <div className="flex-1 min-h-[200px] lg:min-h-0">
              <Editor
                language="javascript"
                value={js}
                onChange={setJs}
                theme={theme}
                isVisible={editorVisibility.js}
                onToggleVisibility={() => toggleEditorVisibility('js')}
                canHide={editorVisibility.html || editorVisibility.css}
              />
            </div>
          )}

          {/* Show hidden editors indicator */}
          {(!editorVisibility.html || !editorVisibility.css || !editorVisibility.js) && (
            <div className={`p-3 border-t ${theme === 'dark' ? 'border-dark-border bg-dark-surface' : 'border-light-border bg-light-surface'}`}>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  Hidden editors:
                </span>
                {!editorVisibility.html && (
                  <button
                    onClick={() => toggleEditorVisibility('html')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all hover:scale-105 ${
                      theme === 'dark'
                        ? 'bg-dark-bg text-gray-300 hover:bg-dark-border hover:text-white border border-dark-border'
                        : 'bg-light-bg text-gray-700 hover:bg-light-border hover:text-gray-900 border border-light-border'
                    }`}
                    title="Show HTML editor"
                  >
                    📄 HTML
                  </button>
                )}
                {!editorVisibility.css && (
                  <button
                    onClick={() => toggleEditorVisibility('css')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all hover:scale-105 ${
                      theme === 'dark'
                        ? 'bg-dark-bg text-gray-300 hover:bg-dark-border hover:text-white border border-dark-border'
                        : 'bg-light-bg text-gray-700 hover:bg-light-border hover:text-gray-900 border border-light-border'
                    }`}
                    title="Show CSS editor"
                  >
                    🎨 CSS
                  </button>
                )}
                {!editorVisibility.js && (
                  <button
                    onClick={() => toggleEditorVisibility('js')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all hover:scale-105 ${
                      theme === 'dark'
                        ? 'bg-dark-bg text-gray-300 hover:bg-dark-border hover:text-white border border-dark-border'
                        : 'bg-light-bg text-gray-700 hover:bg-light-border hover:text-gray-900 border border-light-border'
                    }`}
                    title="Show JavaScript editor"
                  >
                    ⚡ JavaScript
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Side - Real-time Preview */}
        <div className={`${editorVisibility.html || editorVisibility.css || editorVisibility.js ? 'w-full lg:w-1/2' : 'w-full'} overflow-hidden min-h-[400px] lg:min-h-0 transition-all duration-300`}>
          <Preview
            srcDoc={srcDoc}
            theme={theme}
            onRefresh={handleRun}
          />
        </div>
      </div>

      {/* Footer Info */}
      <footer className={`border-t px-4 py-2 text-xs text-center ${
        theme === 'dark' 
          ? 'bg-dark-surface border-dark-border text-gray-400' 
          : 'bg-light-surface border-light-border text-gray-600'
      }`}>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <span>💡 Tip: Use Cmd/Ctrl + Enter to run, Cmd/Ctrl + S to save</span>
          <span>•</span>
          <span>Made with ❤️ using React + Vite</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

