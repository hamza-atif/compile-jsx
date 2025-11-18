/**
 * Download utility for exporting files
 */
import JSZip from 'jszip';
import { compileCode } from './compiler';

/**
 * Download a single file
 * @param {string} content - File content
 * @param {string} filename - File name
 * @param {string} mimeType - MIME type
 */
const downloadFile = (content, filename, mimeType = 'text/plain') => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Download compiled HTML file
 * @param {string} html - HTML code
 * @param {string} css - CSS code
 * @param {string} js - JavaScript code
 */
export const downloadHTML = (html, css, js) => {
  const compiledHTML = compileCode(html, css, js);
  downloadFile(compiledHTML, 'index.html', 'text/html');
};

/**
 * Download project as ZIP containing separate HTML, CSS, and JS files
 * @param {string} html - HTML code
 * @param {string} css - CSS code
 * @param {string} js - JavaScript code
 * @returns {Promise<void>}
 */
export const downloadZIP = async (html, css, js) => {
  try {
    const zip = new JSZip();
    
    // Add individual files
    zip.file('index.html', createStandaloneHTML(html));
    zip.file('styles.css', css);
    zip.file('script.js', js);
    
    // Add a README
    const readme = `# Compile JSX Project

This project was created using Compile JSX.

## Files

- \`index.html\` - Your HTML structure
- \`styles.css\` - Your CSS styles
- \`script.js\` - Your JavaScript code

## Usage

Simply open \`index.html\` in a web browser to view your project.

## About

Created with ❤️ using Compile JSX
Visit: https://github.com/yourusername/compile-jsx
`;
    
    zip.file('README.md', readme);
    
    // Generate ZIP file
    const content = await zip.generateAsync({ type: 'blob' });
    
    // Download
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = `compile-jsx-project-${Date.now()}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Failed to create ZIP:', error);
    throw error;
  }
};

/**
 * Create standalone HTML file that references external CSS and JS
 * @param {string} html - HTML code
 * @returns {string}
 */
const createStandaloneHTML = (html) => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Compile JSX Project</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  ${html}
  <script src="script.js"></script>
</body>
</html>`;
};

/**
 * Copy code to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>}
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};

