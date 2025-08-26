/** @jsx h */

/**
 * 🎯 WTF is JSX? - Simple Demo
 * 
 * This shows exactly how JSX works in 3 steps:
 * 1. Babel transforms JSX to h() calls
 * 2. h() creates JavaScript objects 
 * 3. render() converts objects to real DOM
 */

// Some demo data
const ITEMS = ['React', 'Vue', 'Svelte', 'Angular'];

// A simple function that returns JSX (no fancy component logic)
function createFrameworkList(items) {
  return (
    <ul className="frameworks">
      {items.map(item => <li className="framework-item">🚀 {item}</li>)}
    </ul>
  );
}

// Our main JSX structure
let app = (
  <div id="app">
    <header>
      <h1>🤯 WTF is JSX? Live Demo!</h1>
      <p>This page is built with a <strong>custom JSX renderer</strong> (no React!)</p>
    </header>
    
    <main>
      <section>
        <h3>👋 Hello Randy!</h3>
        <p>Check out these popular frameworks:</p>
        {createFrameworkList(ITEMS)}
      </section>
      
      <section>
        <h3>🧠 The Magic:</h3>
        <p>Every JSX element above becomes a <code>h()</code> function call!</p>
        <p>Then <code>render()</code> converts these objects to real DOM elements.</p>
      </section>
    </main>
  </div>
);

// =====================================
// 🎯 THE CORE: JSX RENDERER FUNCTIONS
// =====================================

/**
 * 🎭 STEP 2: h() function (hyperscript)
 * This is what JSX gets transpiled to!
 * <div id="hello">World</div> becomes h('div', {id: 'hello'}, 'World')
 */
function h(nodeName, attributes, ...children) {
  // Flatten children array (handles nested arrays from map, etc.)
  let flatChildren = children.length ? [].concat(...children) : null;
  
  return {
    nodeName,           // 'div', 'span', etc.
    attributes,         // {id: 'hello', className: 'test'}
    children: flatChildren  // ['World', otherVNodes...]
  };
}

/**
 * 🏗️ STEP 3: render() function
 * Takes our objects and creates real DOM elements
 */
function render(vnode) {
  // Handle text nodes (strings/numbers)
  if (typeof vnode === 'string' || typeof vnode === 'number') {
    return document.createTextNode(vnode);
  }
  
  // Handle null/undefined
  if (!vnode) {
    return document.createTextNode('');
  }
  
  // Handle arrays (multiple children)
  if (Array.isArray(vnode)) {
    const fragment = document.createDocumentFragment();
    vnode.forEach(child => fragment.appendChild(render(child)));
    return fragment;
  }
  
  // Create the HTML element
  const element = document.createElement(vnode.nodeName);
  
  // Apply attributes
  const attributes = vnode.attributes || {};
  Object.keys(attributes).forEach(key => {
    if (key === 'className') {
      element.className = attributes[key];
    } else {
      element.setAttribute(key, attributes[key]);
    }
  });
  
  // Render children recursively
  const children = vnode.children || [];
  children.forEach(child => {
    if (child !== null && child !== undefined && child !== false) {
      element.appendChild(render(child));
    }
  });
  
  return element;
}

// =====================================
// 🎯 RENDER THE APP
// =====================================

console.log('🚀 Building Virtual DOM...');
console.log('📦 Virtual DOM:', app);

console.log('🎨 Converting to Real DOM...');
const dom = render(app);
console.log('✅ Real DOM ready!');

// Add to page
document.body.appendChild(dom);

// Show the Virtual DOM structure
const vdomJson = JSON.stringify(app, null, 2);
const vdomDisplay = (
  <details style="margin-top: 20px; padding: 15px; border: 1px solid #ddd;">
    <summary style="cursor: pointer; font-weight: bold;">
      🔍 Click to see the Virtual DOM (it's just objects!)
    </summary>
    <pre style="padding: 10px; overflow-x: auto; font-size: 12px;">
      {vdomJson}
    </pre>
  </details>
);

document.body.appendChild(render(vdomDisplay));

// =====================================
// 🎨 SIMPLE STYLES
// =====================================

const styles = `
  body {
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    line-height: 1.6;
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    min-height: 100vh;
  }
  
  #app {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 15px;
    padding: 30px;
    backdrop-filter: blur(10px);
  }
  
  .frameworks {
    list-style: none;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }
  
  .framework-item {
    background: rgba(255, 255, 255, 0.2);
    padding: 10px;
    border-radius: 8px;
    text-align: center;
  }
  
  code {
    background: rgba(0, 0, 0, 0.2);
    padding: 2px 6px;
    border-radius: 4px;
  }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);