import { Sun, Moon, Code2, Keyboard } from 'lucide-react';
import { useState } from 'react';

const Header = ({ theme, onThemeToggle }) => {
  const [showShortcuts, setShowShortcuts] = useState(false);

  return (
    <header className={`header border-b shadow-sm ${
      theme === 'dark' 
        ? 'bg-dark-surface border-dark-border' 
        : 'bg-light-surface border-light-border'
    }`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl shadow-lg transition-transform hover:scale-105 ${
              theme === 'dark' 
                ? 'bg-gradient-to-br from-purple-500 to-blue-500' 
                : 'bg-gradient-to-br from-purple-600 to-blue-600'
            }`}>
              <Code2 size={22} className="text-white" />
            </div>
            <div>
              <h1 className={`text-xl font-bold tracking-tight ${
                theme === 'dark' ? 'text-dark-text' : 'text-light-text'
              }`}>
                Compile JSX
              </h1>
              <p className={`text-xs mt-0.5 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Online Code Editor
              </p>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Keyboard Shortcuts Button */}
            <button
              onClick={() => setShowShortcuts(!showShortcuts)}
              className={`p-2.5 rounded-lg transition-all ${
                theme === 'dark'
                  ? 'bg-dark-bg hover:bg-dark-border text-gray-400 hover:text-dark-text'
                  : 'bg-light-bg hover:bg-light-border text-gray-600 hover:text-light-text'
              }`}
              title="Keyboard Shortcuts"
            >
              <Keyboard size={18} />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={onThemeToggle}
              className={`p-2.5 rounded-lg transition-all hover:scale-105 ${
                theme === 'dark'
                  ? 'bg-dark-bg hover:bg-dark-border text-yellow-400 hover:text-yellow-300'
                  : 'bg-light-bg hover:bg-light-border text-gray-700 hover:text-gray-900'
              }`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>

        {/* Keyboard Shortcuts Panel */}
        {showShortcuts && (
          <div className={`mt-3 pt-3 border-t ${
            theme === 'dark' ? 'border-dark-border' : 'border-light-border'
          }`}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className={`p-2 rounded ${
                theme === 'dark' ? 'bg-dark-bg' : 'bg-light-bg'
              }`}>
                <kbd className={`px-2 py-1 rounded font-mono ${
                  theme === 'dark' ? 'bg-dark-border' : 'bg-gray-200'
                }`}>Ctrl/Cmd</kbd>
                <span className="mx-1">+</span>
                <kbd className={`px-2 py-1 rounded font-mono ${
                  theme === 'dark' ? 'bg-dark-border' : 'bg-gray-200'
                }`}>Enter</kbd>
                <span className="ml-2 text-gray-500">Run</span>
              </div>
              <div className={`p-2 rounded ${
                theme === 'dark' ? 'bg-dark-bg' : 'bg-light-bg'
              }`}>
                <kbd className={`px-2 py-1 rounded font-mono ${
                  theme === 'dark' ? 'bg-dark-border' : 'bg-gray-200'
                }`}>Ctrl/Cmd</kbd>
                <span className="mx-1">+</span>
                <kbd className={`px-2 py-1 rounded font-mono ${
                  theme === 'dark' ? 'bg-dark-border' : 'bg-gray-200'
                }`}>S</kbd>
                <span className="ml-2 text-gray-500">Save</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

