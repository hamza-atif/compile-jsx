/**
 * Compiler utility for compiling HTML, CSS, and JavaScript into a single document
 */

/**
 * Compiles HTML, CSS, and JavaScript into a complete HTML document
 * @param {string} html - HTML code
 * @param {string} css - CSS code
 * @param {string} js - JavaScript code
 * @returns {string} - Complete HTML document
 */
export const compileCode = (html, css, js) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="script-src 'unsafe-inline' 'unsafe-eval' *; style-src 'unsafe-inline' *;">
  <style>
    /* Reset and base styles */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.6;
    }
    
    /* User CSS */
    ${css}
  </style>
</head>
<body>
  ${html}
  
  <script type="module">
    // ============================================
    // ES6+ JavaScript Support - Full Modern JS!
    // ============================================
    // This environment supports ALL ES6+ features:
    // 
    // ✓ ES6 Modules (import/export)
    // ✓ Arrow functions (() => {})
    // ✓ const/let (block scoping)
    // ✓ Destructuring ({a, b} = obj)
    // ✓ Classes (class MyClass {})
    // ✓ Async/Await (async function)
    // ✓ Promises (new Promise())
    // ✓ Template literals (\`string\`)
    // ✓ Spread operator (...arr)
    // ✓ Rest parameters (...args)
    // ✓ Default parameters (func(a = 1))
    // ✓ Computed property names ({[key]: value})
    // ✓ Object shorthand ({a, b})
    // ✓ Dynamic imports (import())
    // ✓ And all other modern JavaScript features!
    //
    // Note: For external modules, use dynamic imports:
    // const module = await import('https://cdn.example.com/module.js');
    // ============================================
    
    // Console interception - send messages to parent window
    const originalConsole = {
      log: console.log.bind(console),
      error: console.error.bind(console),
      warn: console.warn.bind(console),
      info: console.info.bind(console),
      debug: console.debug.bind(console),
      table: console.table.bind(console),
      clear: console.clear.bind(console)
    };

    // Function to send console messages to parent
    function sendConsoleMessage(type, args) {
      try {
        const message = {
          type: 'console',
          method: type,
          args: Array.from(args).map(arg => {
            if (typeof arg === 'object' && arg !== null) {
              try {
                return JSON.stringify(arg, null, 2);
              } catch (e) {
                return String(arg);
              }
            }
            return String(arg);
          }),
          timestamp: new Date().toISOString()
        };
        window.parent.postMessage(message, '*');
      } catch (e) {
        // Fallback if postMessage fails
        originalConsole.error('Failed to send console message:', e);
      }
    }

    // Override console methods
    console.log = function(...args) {
      originalConsole.log(...args);
      sendConsoleMessage('log', args);
    };

    console.error = function(...args) {
      originalConsole.error(...args);
      sendConsoleMessage('error', args);
    };

    console.warn = function(...args) {
      originalConsole.warn(...args);
      sendConsoleMessage('warn', args);
    };

    console.info = function(...args) {
      originalConsole.info(...args);
      sendConsoleMessage('info', args);
    };

    console.debug = function(...args) {
      originalConsole.debug(...args);
      sendConsoleMessage('debug', args);
    };

    console.table = function(...args) {
      originalConsole.table(...args);
      sendConsoleMessage('table', args);
    };

    console.clear = function() {
      originalConsole.clear();
      sendConsoleMessage('clear', []);
    };

    // Error handling wrapper
    window.addEventListener('error', function(event) {
      console.error('Runtime Error:', event.error);
      const errorDiv = document.createElement('div');
      errorDiv.style.cssText = 'position: fixed; top: 10px; right: 10px; background: #ff4444; color: white; padding: 12px 16px; border-radius: 6px; font-family: monospace; font-size: 12px; max-width: 400px; z-index: 9999; box-shadow: 0 4px 12px rgba(0,0,0,0.3);';
      errorDiv.textContent = event.error?.message || 'An error occurred';
      document.body.appendChild(errorDiv);
      setTimeout(() => errorDiv.remove(), 5000);
    });
    
    // Unhandled promise rejection
    window.addEventListener('unhandledrejection', function(event) {
      console.error('Unhandled Promise Rejection:', event.reason);
    });
    
    // User JavaScript
    try {
      ${js}
    } catch (error) {
      console.error('Execution Error:', error);
      const errorDiv = document.createElement('div');
      errorDiv.style.cssText = 'position: fixed; top: 10px; right: 10px; background: #ff4444; color: white; padding: 12px 16px; border-radius: 6px; font-family: monospace; font-size: 12px; max-width: 400px; z-index: 9999; box-shadow: 0 4px 12px rgba(0,0,0,0.3);';
      errorDiv.textContent = error.message;
      document.body.appendChild(errorDiv);
    }
  </script>
</body>
</html>
  `.trim();
};

/**
 * Default template code
 */
export const DEFAULT_HTML = `<div class="container">
  <h1>Welcome to Compile JSX</h1>
  <p>Start coding and see live results!</p>
  <button id="clickBtn">Click Me</button>
  <div id="output"></div>
</div>`;

export const DEFAULT_CSS = `body {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  background: white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  text-align: center;
  max-width: 500px;
}

h1 {
  color: #667eea;
  margin-bottom: 1rem;
  font-size: 2rem;
}

p {
  color: #666;
  margin-bottom: 2rem;
}

button {
  background: #667eea;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

button:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

#output {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #f7f7f7;
  border-radius: 6px;
  min-height: 50px;
}`;

export const DEFAULT_JS = `// Welcome to Compile JSX!
// Full ES6+ JavaScript Support! ✨
// Supports: Classes, Arrow Functions, Async/Await, Destructuring, Modules, and more!

// ES6+ Features Example
class Counter {
  constructor(element) {
    this.element = element;
    this.count = 0;
  }
  
  increment() {
    this.count++;
    this.update();
  }
  
  update() {
    this.element.textContent = \`Count: \${this.count}\`;
  }
}

const button = document.getElementById('clickBtn');
const output = document.getElementById('output');

// Using arrow functions and template literals
let clickCount = 0;

button.addEventListener('click', () => {
  clickCount++;
  output.innerHTML = \`
    <h3>Button clicked \${clickCount} time\${clickCount === 1 ? '' : 's'}!</h3>
    <p>Keep clicking to see the magic ✨</p>
  \`;
  
  // Log to console
  console.log('Button clicked! Count:', clickCount);
  
  // Add some fun animation
  output.style.transform = 'scale(1.05)';
  setTimeout(() => {
    output.style.transform = 'scale(1)';
  }, 200);
});

// Initial message
output.innerHTML = '<p style="color: #999;">Click the button above!</p>';

// ES6+ Examples
console.log('🚀 Compile JSX is ready with ES6+ support!');

// Arrow functions
const greet = (name) => \`Hello, \${name}!\`;
console.log(greet('Developer'));

// Destructuring
const user = { name: 'John', age: 30, city: 'NYC' };
const { name, age } = user;
console.log(\`User: \${name}, Age: \${age}\`);

// Spread operator
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log('Spread array:', arr2);

// Async/Await example
async function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => resolve('Data loaded!'), 100);
  });
}

fetchData().then(data => console.log('Async result:', data));

// Template literals
const message = \`ES6+ features work perfectly!
- Arrow functions ✓
- Template literals ✓
- Destructuring ✓
- Classes ✓
- Async/Await ✓
\`;
console.info(message);

// Example with objects
console.log('User data:', { name: 'Developer', age: 25, active: true });`;

