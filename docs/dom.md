# Virtual DOM Guide

Learn how our framework's Virtual DOM system makes web applications faster and easier to build.

## What is Virtual DOM?

```mermaid
graph TD
    subgraph VirtualDOM["Virtual DOM vs Real DOM"]
        VTree["Virtual DOM Tree"] --> Diff["Difference Check"]
        RTree["Real DOM Tree"] --> Diff
        Diff --> Update["Update Only Changes"]
        Update --> RTree
    end
    
    style VTree fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style RTree fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Diff fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
```

## Traditional DOM vs Our Approach

### Traditional Way
```javascript
// Creating elements the traditional way
const div = document.createElement('div');
div.className = 'container';

const h1 = document.createElement('h1');
h1.textContent = 'Hello';

div.appendChild(h1);
document.body.appendChild(div);
```

### Our Framework Way
```javascript
// Creating elements with our framework
const element = createElement('div', 
  { class: 'container' },
  createElement('h1', {}, 'Hello')
);

render(element, document.body);
```

## How createElement Works

```mermaid
graph LR
    subgraph Creation["Element Creation"]
        Tag["1. Tag Name"] --> Props["2. Properties"]
        Props --> Kids["3. Children"]
        Kids --> VNode["Virtual Node"]
    end
    
    style Tag fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Props fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Kids fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style VNode fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
```

### Virtual Node Structure
```javascript
// Example Virtual Node
{
  tag: 'div',
  attrs: { class: 'container' },
  children: [
    {
      tag: 'h1',
      attrs: {},
      children: ['Hello']
    }
  ]
}
```

## Common Element Creation Patterns

### 1. Simple Elements
```javascript
// Single element
createElement('div', { class: 'box' }, 'Content');

// With multiple children
createElement('div', { class: 'container' },
  createElement('h1', {}, 'Title'),
  createElement('p', {}, 'Paragraph')
);
```

### 2. Lists
```javascript
// Creating a list
createElement('ul', { class: 'list' },
  items.map(item => 
    createElement('li', { key: item.id }, item.text)
  )
);
```

### 3. Forms
```javascript
// Form creation
createElement('form', { onsubmit: handleSubmit },
  createElement('input', {
    type: 'text',
    value: inputValue,
    onchange: (e) => setInputValue(e.target.value)
  }),
  createElement('button', { type: 'submit' }, 'Submit')
);
```

## Event Handling in Virtual DOM

```mermaid
graph TD
    subgraph Events["Event Handling Process"]
        Create["Create Element"] --> Attach["Attach Events"]
        Attach --> Listen["Event Listener"]
        Listen --> Handle["Handle Event"]
        Handle --> Update["Update Virtual DOM"]
    end
    
    style Create fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Attach fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Listen fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Handle fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
```

### Event Handling Example
```javascript
// Traditional way
const button = document.createElement('button');
button.addEventListener('click', handleClick);

// Our framework way
createElement('button', {
  onclick: handleClick,
  class: 'btn'
}, 'Click me');
```

## Best Practices

### 1. Keep Components Simple
```javascript
// Good - Simple component
function Button({ text, onClick }) {
  return createElement('button', 
    { onclick: onClick }, 
    text
  );
}

// Bad - Too complex
function ComplexButton({ text, onClick, /* many props */ }) {
  // ... lots of complex logic ...
}
```

### 2. Use Keys for Lists
```javascript
// Good - Using keys
items.map(item => 
  createElement('li', { key: item.id }, item.text)
);

// Bad - No keys
items.map(item => 
  createElement('li', {}, item.text)
);
```

### 3. Proper Attribute Handling
```javascript
// Good - Proper attributes
createElement('input', {
  type: 'text',
  value: state.value,
  disabled: state.isDisabled
});

// Bad - Incorrect attributes
createElement('input', {
  'type': 'text',
  'value': state.value,
  'disabled': 'true'
});
```

## Performance Tips

```mermaid
graph TD
    subgraph Performance["Performance Optimization"]
        Keys["Use Keys"] --> Lists["Optimize Lists"]
        Lists --> Memo["Memoize When Needed"]
        Memo --> Simple["Keep It Simple"]
    end
    
    style Keys fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Lists fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Memo fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Simple fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
```

1. **Minimize DOM Depth**
2. **Use Keys for Lists**
3. **Avoid Unnecessary Renders**

## Debugging Virtual DOM

```javascript
// Debug helper function
function logVirtualNode(vNode) {
  console.log({
    tag: vNode.tag,
    attrs: vNode.attrs,
    children: vNode.children.length
  });
}

// Usage
const element = createElement('div', { class: 'debug' },
  createElement('h1', {}, 'Debug Me')
);
logVirtualNode(element);
```

## Common Patterns

### 1. Conditional Rendering
```javascript
createElement('div', {},
  isVisible && createElement('p', {}, 'Visible content'),
  isError ? createElement('span', { class: 'error' }, errorMessage)
         : null
);
```

### 2. Dynamic Classes
```javascript
createElement('div', {
  class: `base-class ${isActive ? 'active' : ''}`
});
```

### 3. Form Input Binding
```javascript
createElement('input', {
  value: state.value,
  onchange: (e) => setState({ value: e.target.value })
});
```

Need help? Check related docs:
- [Event System](events.md)
- [State Management](state-management.md)
- [Router Guide](router.md)
