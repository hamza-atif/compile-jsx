import { useEffect, useRef, useState } from 'react';
import { AlertCircle, RefreshCw, Maximize2, Loader2, Terminal, X, Trash2 } from 'lucide-react';

const Preview = ({ srcDoc, theme = 'dark', onRefresh }) => {
  const iframeRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [error, setError] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [consoleMessages, setConsoleMessages] = useState([]);
  const [showConsole, setShowConsole] = useState(true);
  const [consoleHeight, setConsoleHeight] = useState(200);
  const consoleEndRef = useRef(null);
  const isResizingRef = useRef(false);

  // Listen for console messages from iframe
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data && event.data.type === 'console') {
        if (event.data.method === 'clear') {
          setConsoleMessages([]);
        } else {
          setConsoleMessages(prev => [...prev, {
            method: event.data.method,
            args: event.data.args,
            timestamp: event.data.timestamp
          }]);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Auto-scroll console to bottom
  useEffect(() => {
    if (consoleEndRef.current && showConsole) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleMessages, showConsole]);

  // Handle console resize
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isResizingRef.current) {
        const container = iframeRef.current?.parentElement?.parentElement;
        if (container) {
          const containerRect = container.getBoundingClientRect();
          const newHeight = containerRect.height - (e.clientY - containerRect.top);
          const minHeight = 100;
          const maxHeight = Math.max(400, containerRect.height * 0.7);
          setConsoleHeight(Math.max(minHeight, Math.min(maxHeight, newHeight)));
        }
      }
    };

    const handleMouseUp = () => {
      isResizingRef.current = false;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  useEffect(() => {
    setError(null);
    if (srcDoc) {
      setIsUpdating(true);
      // Clear console when code updates
      setConsoleMessages([]);
      // Reset updating state after a short delay to show the update indicator
      const timer = setTimeout(() => {
        setIsUpdating(false);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [srcDoc]);

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      iframeRef.current?.parentElement?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <div className="preview-container flex flex-col h-full">
      {/* Preview Header */}
      <div className={`preview-header px-4 py-2 border-b flex items-center justify-between ${
        theme === 'dark' 
          ? 'bg-dark-surface border-dark-border' 
          : 'bg-light-surface border-light-border'
      }`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">👁️</span>
          <span className={`font-semibold text-sm ${
            theme === 'dark' ? 'text-dark-text' : 'text-light-text'
          }`}>
            Live Preview
          </span>
          {isUpdating && (
            <div className="flex items-center gap-1.5 ml-2">
              <Loader2 size={12} className="animate-spin text-blue-500" />
              <span className="text-xs text-blue-500">Updating...</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowConsole(!showConsole)}
            className={`p-1.5 rounded hover:bg-opacity-80 transition-colors ${
              showConsole 
                ? 'bg-blue-500/20 text-blue-500' 
                : theme === 'dark' 
                  ? 'hover:bg-dark-border text-dark-text' 
                  : 'hover:bg-light-border text-light-text'
            }`}
            title={showConsole ? "Hide Console" : "Show Console"}
          >
            <Terminal size={16} />
          </button>
          
          {showConsole && consoleMessages.length > 0 && (
            <button
              onClick={() => setConsoleMessages([])}
              className={`p-1.5 rounded hover:bg-opacity-80 transition-colors ${
                theme === 'dark' 
                  ? 'hover:bg-dark-border text-dark-text' 
                  : 'hover:bg-light-border text-light-text'
              }`}
              title="Clear Console"
            >
              <Trash2 size={16} />
            </button>
          )}
          
          <button
            onClick={onRefresh}
            className={`p-1.5 rounded hover:bg-opacity-80 transition-colors ${
              theme === 'dark' 
                ? 'hover:bg-dark-border' 
                : 'hover:bg-light-border'
            }`}
            title="Refresh Preview"
          >
            <RefreshCw 
              size={16} 
              className={theme === 'dark' ? 'text-dark-text' : 'text-light-text'} 
            />
          </button>
          
          <button
            onClick={handleFullscreen}
            className={`p-1.5 rounded hover:bg-opacity-80 transition-colors ${
              theme === 'dark' 
                ? 'hover:bg-dark-border' 
                : 'hover:bg-light-border'
            }`}
            title="Fullscreen"
          >
            <Maximize2 
              size={16} 
              className={theme === 'dark' ? 'text-dark-text' : 'text-light-text'} 
            />
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="px-4 py-3 bg-red-500/10 border-b border-red-500/20 flex items-start gap-2">
          <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-500">Runtime Error</p>
            <p className="text-xs text-red-400 mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Preview Iframe and Console */}
      <div className={`preview-body flex-1 overflow-hidden flex flex-col ${
        theme === 'dark' ? 'bg-white' : 'bg-white'
      }`}>
        {/* Preview Iframe */}
        <div className={`flex-1 overflow-hidden ${showConsole ? 'border-b' : ''} ${
          theme === 'dark' ? 'border-dark-border' : 'border-gray-200'
        }`}>
          {srcDoc ? (
            <iframe
              ref={iframeRef}
              srcDoc={srcDoc}
              title="Preview"
              sandbox="allow-scripts allow-modals allow-forms allow-popups allow-same-origin allow-downloads"
              className="w-full h-full border-0"
              style={{ 
                width: '100%', 
                height: '100%',
                border: 'none',
                background: 'white'
              }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
              <div className="text-center">
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  Preview will appear here
                </p>
                <p className={`text-xs mt-2 ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  Click "Run" or enable "Auto-run" to see output
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Console Panel */}
        {showConsole && (
          <>
            {/* Resize Handle */}
            <div
              onMouseDown={(e) => {
                e.preventDefault();
                isResizingRef.current = true;
              }}
              className={`cursor-ns-resize h-1 hover:h-1.5 transition-all ${
                theme === 'dark' ? 'bg-dark-border hover:bg-blue-500' : 'bg-gray-700 hover:bg-blue-500'
              }`}
              style={{ minHeight: '4px' }}
            />
            
            <div 
              className={`console-panel flex flex-col ${
                theme === 'dark' 
                  ? 'bg-dark-surface border-t border-dark-border' 
                  : 'bg-gray-900 border-t border-gray-700'
              }`} 
              style={{ height: `${consoleHeight}px`, minHeight: '100px', maxHeight: '400px' }}
            >
              {/* Console Header */}
              <div className={`px-3 py-2 flex items-center justify-between border-b ${
                theme === 'dark' ? 'border-dark-border' : 'border-gray-700'
              }`}>
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-gray-400" />
                  <span className="text-xs font-semibold text-gray-400">
                    Console {consoleMessages.length > 0 && `(${consoleMessages.length})`}
                  </span>
                </div>
                <button
                  onClick={() => setShowConsole(false)}
                  className="p-1 hover:bg-gray-700 rounded"
                  title="Hide Console"
                >
                  <X size={14} className="text-gray-400" />
                </button>
              </div>

            {/* Console Messages */}
            <div className="flex-1 overflow-y-auto p-2 font-mono text-xs">
              {consoleMessages.length === 0 ? (
                <div className="text-gray-500 text-xs italic px-2 py-4">
                  Console output will appear here...
                </div>
              ) : (
                consoleMessages.map((msg, index) => {
                  const getMessageColor = () => {
                    switch (msg.method) {
                      case 'error': return 'text-red-400';
                      case 'warn': return 'text-yellow-400';
                      case 'info': return 'text-blue-400';
                      case 'debug': return 'text-purple-400';
                      default: return 'text-gray-300';
                    }
                  };

                  const getMethodLabel = () => {
                    switch (msg.method) {
                      case 'error': return 'ERROR';
                      case 'warn': return 'WARN';
                      case 'info': return 'INFO';
                      case 'debug': return 'DEBUG';
                      default: return 'LOG';
                    }
                  };

                  const getMethodBg = () => {
                    switch (msg.method) {
                      case 'error': return 'bg-red-500/20';
                      case 'warn': return 'bg-yellow-500/20';
                      case 'info': return 'bg-blue-500/20';
                      case 'debug': return 'bg-purple-500/20';
                      default: return 'bg-gray-500/20';
                    }
                  };

                  return (
                    <div key={index} className="mb-1 flex items-start gap-2">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${getMethodBg()} ${getMessageColor()} flex-shrink-0`}>
                        {getMethodLabel()}
                      </span>
                      <span className={`flex-1 ${getMessageColor()} break-words`}>
                        {msg.args.join(' ')}
                      </span>
                    </div>
                  );
                })
              )}
              <div ref={consoleEndRef} />
            </div>
          </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Preview;

