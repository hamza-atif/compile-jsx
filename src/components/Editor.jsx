import { useEffect, useRef } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import { githubLight } from '@uiw/codemirror-theme-github';
import { Eye, EyeOff } from 'lucide-react';

const Editor = ({ 
  language, 
  value, 
  onChange, 
  theme = 'dark',
  readOnly = false,
  isVisible = true,
  onToggleVisibility,
  canHide = true
}) => {
  const editorRef = useRef(null);

  // Get language extension based on type
  const getLanguageExtension = () => {
    switch (language) {
      case 'html':
        return [html()];
      case 'css':
        return [css()];
      case 'javascript':
      case 'js':
        return [javascript()];
      default:
        return [];
    }
  };

  // Get language display name
  const getLanguageLabel = () => {
    switch (language) {
      case 'html':
        return 'HTML';
      case 'css':
        return 'CSS';
      case 'javascript':
      case 'js':
        return 'JavaScript';
      default:
        return language.toUpperCase();
    }
  };

  // Get language icon
  const getLanguageIcon = () => {
    switch (language) {
      case 'html':
        return '📄';
      case 'css':
        return '🎨';
      case 'javascript':
      case 'js':
        return '⚡';
      default:
        return '📝';
    }
  };

  const codemirrorTheme = theme === 'dark' ? vscodeDark : githubLight;

  return (
    <div className="editor-container flex flex-col h-full">
      {/* Editor Header */}
      <div className={`editor-header px-4 py-2 border-b flex items-center justify-between ${
        theme === 'dark' 
          ? 'bg-dark-surface border-dark-border' 
          : 'bg-light-surface border-light-border'
      }`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">{getLanguageIcon()}</span>
          <span className={`font-semibold text-sm ${
            theme === 'dark' ? 'text-dark-text' : 'text-light-text'
          }`}>
            {getLanguageLabel()}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          {readOnly && (
            <span className="text-xs px-2 py-1 rounded bg-yellow-500/20 text-yellow-600">
              Read Only
            </span>
          )}
          
          {canHide && onToggleVisibility && (
            <button
              onClick={onToggleVisibility}
              className={`p-1.5 rounded transition-all hover:scale-110 ${
                theme === 'dark'
                  ? 'hover:bg-dark-border text-gray-400 hover:text-blue-400'
                  : 'hover:bg-light-border text-gray-600 hover:text-blue-600'
              }`}
              title={isVisible ? `Hide ${getLanguageLabel()}` : `Show ${getLanguageLabel()}`}
            >
              {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}
        </div>
      </div>

      {/* CodeMirror Editor */}
      <div className="editor-body flex-1 overflow-auto" ref={editorRef}>
        <CodeMirror
          value={value}
          height="100%"
          theme={codemirrorTheme}
          extensions={getLanguageExtension()}
          onChange={onChange}
          readOnly={readOnly}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightSpecialChars: true,
            history: true,
            foldGutter: true,
            drawSelection: true,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            syntaxHighlighting: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            rectangularSelection: true,
            crosshairCursor: true,
            highlightActiveLine: true,
            highlightSelectionMatches: true,
            closeBracketsKeymap: true,
            defaultKeymap: true,
            searchKeymap: true,
            historyKeymap: true,
            foldKeymap: true,
            completionKeymap: true,
            lintKeymap: true,
          }}
          style={{
            fontSize: '14px',
            height: '100%',
          }}
        />
      </div>
    </div>
  );
};

export default Editor;

