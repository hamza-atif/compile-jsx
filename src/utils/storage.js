/**
 * LocalStorage utility for saving and loading projects
 */

const STORAGE_KEY = 'compile-jsx-project';
const AUTOSAVE_KEY = 'compile-jsx-autosave';

/**
 * Save project to localStorage
 * @param {Object} project - Project data { html, css, js }
 * @param {boolean} isAutoSave - Whether this is an autosave
 * @returns {boolean} - Success status
 */
export const saveProject = (project, isAutoSave = false) => {
  try {
    const key = isAutoSave ? AUTOSAVE_KEY : STORAGE_KEY;
    const dataToSave = {
      ...project,
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    };
    localStorage.setItem(key, JSON.stringify(dataToSave));
    return true;
  } catch (error) {
    console.error('Failed to save project:', error);
    return false;
  }
};

/**
 * Load project from localStorage
 * @param {boolean} fromAutoSave - Whether to load from autosave
 * @returns {Object|null} - Project data or null if not found
 */
export const loadProject = (fromAutoSave = false) => {
  try {
    const key = fromAutoSave ? AUTOSAVE_KEY : STORAGE_KEY;
    const data = localStorage.getItem(key);
    if (!data) return null;
    
    const project = JSON.parse(data);
    return {
      html: project.html || '',
      css: project.css || '',
      js: project.js || '',
      timestamp: project.timestamp
    };
  } catch (error) {
    console.error('Failed to load project:', error);
    return null;
  }
};

/**
 * Check if a saved project exists
 * @returns {boolean}
 */
export const hasSavedProject = () => {
  return localStorage.getItem(STORAGE_KEY) !== null;
};

/**
 * Check if an autosave exists
 * @returns {boolean}
 */
export const hasAutoSave = () => {
  return localStorage.getItem(AUTOSAVE_KEY) !== null;
};

/**
 * Clear saved project
 * @param {boolean} clearAutoSave - Whether to also clear autosave
 */
export const clearProject = (clearAutoSave = false) => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    if (clearAutoSave) {
      localStorage.removeItem(AUTOSAVE_KEY);
    }
  } catch (error) {
    console.error('Failed to clear project:', error);
  }
};

/**
 * Get project metadata
 * @returns {Object|null}
 */
export const getProjectMetadata = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    
    const project = JSON.parse(data);
    return {
      timestamp: project.timestamp,
      version: project.version
    };
  } catch (error) {
    console.error('Failed to get project metadata:', error);
    return null;
  }
};

