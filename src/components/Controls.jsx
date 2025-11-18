import { 
  Play, 
  RotateCcw, 
  Download, 
  Save, 
  FolderOpen,
  FileArchive,
  Loader2
} from 'lucide-react';
import { useState } from 'react';

const Controls = ({ 
  onRun, 
  onReset, 
  onSave, 
  onLoad, 
  onDownloadHTML, 
  onDownloadZip,
  theme = 'dark',
  autoRun = true,
  onAutoRunToggle
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  const handleSave = async () => {
    setSaveStatus('saving');
    await onSave();
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus(null), 2000);
  };

  const handleDownloadZip = async () => {
    setIsDownloading(true);
    try {
      await onDownloadZip();
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const buttonClass = `flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 hover:scale-105 active:scale-95 ${
    theme === 'dark'
      ? 'shadow-sm'
      : 'shadow-sm'
  }`;

  return (
    <div className={`controls border-b shadow-sm ${
      theme === 'dark' 
        ? 'bg-dark-surface border-dark-border' 
        : 'bg-light-surface border-light-border'
    }`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          {/* Left Side - Main Actions */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={onRun}
              disabled={autoRun}
              className={`${buttonClass} ${
                autoRun 
                  ? 'bg-gray-400/50 text-gray-500 cursor-not-allowed opacity-50' 
                  : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30 hover:shadow-green-500/40 hover:from-green-600 hover:to-emerald-600'
              }`}
              title="Run code (Ctrl/Cmd + Enter)"
            >
              <Play size={16} className={autoRun ? '' : 'fill-white'} />
              <span>Run</span>
            </button>

            <button
              onClick={onReset}
              className={`${buttonClass} ${
                theme === 'dark'
                  ? 'bg-dark-bg text-dark-text hover:bg-dark-border border border-dark-border'
                  : 'bg-light-bg text-light-text hover:bg-light-border border border-light-border'
              }`}
              title="Reset to default template"
            >
              <RotateCcw size={16} />
              <span>Reset</span>
            </button>

            {/* Auto-run Toggle */}
            <label className={`flex items-center gap-2.5 cursor-pointer ml-1 px-3 py-2 rounded-lg transition-colors ${
              theme === 'dark'
                ? 'hover:bg-dark-border'
                : 'hover:bg-light-border'
            }`}>
              <input
                type="checkbox"
                checked={autoRun}
                onChange={(e) => onAutoRunToggle(e.target.checked)}
                className={`w-4 h-4 rounded cursor-pointer accent-blue-500 ${
                  theme === 'dark' ? 'bg-dark-bg' : 'bg-white'
                }`}
              />
              <span className={`text-sm font-medium ${
                theme === 'dark' ? 'text-dark-text' : 'text-light-text'
              }`}>
                Auto-run
              </span>
            </label>
          </div>

          {/* Right Side - File Actions */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={handleSave}
              className={`${buttonClass} ${
                saveStatus === 'saved'
                  ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                  : theme === 'dark'
                  ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/30'
                  : 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30'
              }`}
              title="Save to localStorage (Ctrl/Cmd + S)"
            >
              <Save size={16} />
              <span>{saveStatus === 'saved' ? 'Saved!' : 'Save'}</span>
            </button>

            <button
              onClick={onLoad}
              className={`${buttonClass} ${
                theme === 'dark'
                  ? 'bg-dark-bg text-dark-text hover:bg-dark-border border border-dark-border'
                  : 'bg-light-bg text-light-text hover:bg-light-border border border-light-border'
              }`}
              title="Load from localStorage"
            >
              <FolderOpen size={16} />
              <span>Load</span>
            </button>

            <div className={`h-6 w-px ${
              theme === 'dark' ? 'bg-dark-border' : 'bg-gray-300'
            }`} />

            <button
              onClick={onDownloadHTML}
              className={`${buttonClass} ${
                theme === 'dark'
                  ? 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg shadow-purple-600/30'
                  : 'bg-purple-500 text-white hover:bg-purple-600 shadow-lg shadow-purple-500/30'
              }`}
              title="Download as HTML file"
            >
              <Download size={16} />
              <span>HTML</span>
            </button>

            <button
              onClick={handleDownloadZip}
              disabled={isDownloading}
              className={`${buttonClass} ${
                isDownloading
                  ? 'bg-gray-400/50 text-gray-500 cursor-not-allowed opacity-50'
                  : theme === 'dark'
                  ? 'bg-orange-600 text-white hover:bg-orange-700 shadow-lg shadow-orange-600/30'
                  : 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/30'
              }`}
              title="Download as ZIP archive"
            >
              {isDownloading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <FileArchive size={16} />
              )}
              <span>ZIP</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;

