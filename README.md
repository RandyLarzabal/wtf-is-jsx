# 🤯 WTF is JSX?

> **"JSX is just HTML in JavaScript!"** - WRONG. Here's what's REALLY happening.

## 🧠 The Big Misconception

Most people think JSX creates HTML elements. **It doesn't.**

JSX creates **JavaScript objects** that describe how to create elements.

```jsx
// This JSX...
<div className="hello">World!</div>

// Becomes this function call...
h('div', { className: 'hello' }, 'World!')

// Which creates this object...
{
  nodeName: 'div',
  attributes: { className: 'hello' },
  children: ['World!']
}
```

## 🚀 Live Demo

**See it in action:**

```bash
git clone https://github.com/randy/wtf-is-jsx.git
cd wtf-is-jsx
npm install
npm run build
```

Then open `src/index.html` in your browser!

## 🔬 The 3-Step Process

### 1. Babel Transforms JSX → Function Calls
```jsx
// You write:
<div id="app">Hello!</div>

// Babel outputs:
h('div', {id: 'app'}, 'Hello!')
```

### 2. The `h()` Function Creates Objects
```js
function h(nodeName, attributes, ...children) {
  return {
    nodeName,     // 'div'
    attributes,   // {id: 'app'}  
    children      // ['Hello!']
  };
}
```

### 3. `render()` Converts Objects → Real DOM
```js
function render(vnode) {
  if (typeof vnode === 'string') {
    return document.createTextNode(vnode);
  }
  
  const element = document.createElement(vnode.nodeName);
  
  // Apply attributes & render children...
  
  return element;
}
```

## 🎯 What This Proves

- **JSX ≠ HTML** - It's syntactic sugar for function calls
- **Virtual DOM** - Just lightweight JavaScript objects  
- **React's Magic** - Uses the exact same concepts (`React.createElement` + `ReactDOM.render`)
- **It's Simple** - You can build your own JSX renderer in ~100 lines!

## 🛠 Project Structure

```
├── src/
│   ├── index.js      # Custom JSX renderer (simple & commented)
│   └── index.html    # Demo page
├── babel.config.json # Tells Babel to use our h() function
└── package.json      # Dependencies
```

## 💡 The Magic Configuration

```json
{
  "plugins": [
    ["@babel/plugin-transform-react-jsx", {
      "pragma": "h"
    }]
  ]
}
```

This tells Babel: "Transform `<div>` to `h('div', ...)` instead of `React.createElement`"

## 🌟 Why This Rocks

✅ **Zero dependencies** (except Babel)  
✅ **Educational** - See exactly how JSX works  
✅ **Practical** - Same patterns as React/Preact/Vue  
✅ **Extensible** - Add features as needed  

---

**Now you know the truth: JSX is just a clever way to write function calls! 🎉**