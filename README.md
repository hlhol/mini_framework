# Mini JavaScript Framework

A lightweight framework for building web applications using a Virtual DOM and simple state management.

## What is Mini Framework?

Mini Framework helps you build web applications by:
- Creating UI elements with JavaScript
- Managing application state effectively
- Handling user interactions smoothly
- Routing between different views

```mermaid
graph LR
    subgraph Framework["Core Features"]
        DOM["💻 Virtual DOM"] --- Events["🎯 Events"]
        Events --- State["📦 State"]
        State --- Router["🛣️ Router"]
    end
    
    style DOM fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Events fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Router fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
```

## How Mini Framework Works

```mermaid
graph TD
    subgraph Process["How Our Framework Works"]
        Create["1. Create Elements"] --> Virtual["2. Virtual DOM"]
        Virtual --> Real["3. Real DOM"]
        Real --> Events["4. Handle Events"]
        Events --> State["5. Update State"]
        State --> Virtual
    end
    
    style Create fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Virtual fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Real fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Events fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
```

## Component Creation Flow

```mermaid
graph LR
    subgraph Creation["Component Creation"]
        Create["createElement()"] --> Virtual["Virtual Node"]
        Virtual --> Process["Process Props"]
        Process --> Children["Add Children"]
        Children --> Final["Final Component"]
    end
    
    style Create fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Virtual fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Process fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Children fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Final fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
```

## State Management Flow

```mermaid
graph TD
    subgraph StateFlow["State Management"]
        Action["User Action"] --> Update["Update State"]
        Update --> Notify["Notify Subscribers"]
        Notify --> Render["Re-render UI"]
        Render --> View["Updated View"]
        View --> Action
    end
    
    style Action fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Notify fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Render fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style View fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
```

## Event Handling System

```mermaid
graph LR
    subgraph Events["Event System"]
        User["User Action"] --> Delegate["Event Delegation"]
        Delegate --> Handler["Event Handler"]
        Handler --> State["State Update"]
        State --> UI["UI Update"]
    end
    
    style User fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Delegate fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Handler fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style UI fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
```

## Application Data Flow

```mermaid
graph TD
    subgraph DataFlow["Data Flow Pattern"]
        Action["1. Action"] --> Store["2. Store"]
        Store --> State["3. State Update"]
        State --> Components["4. Components"]
        Components --> DOM["5. DOM Update"]
        DOM --> User["6. User Interface"]
        User --> Action
    end
    
    style Action fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Store fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Components fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style DOM fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style User fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
```

### Getting Started
### [🚀 Quick Start Guide](docs/getting-started.md)
  - Framework basics
  - Your first component
  - Basic concepts

## Creating UI Elements

### Basic Element Creation
```javascript
// Import the framework
import { createElement, render } from './framework/core/index.js';

// Create a simple element
const title = createElement('h1', {}, 'Hello World');

// Create element with attributes
const button = createElement('button', {
  class: 'primary-btn',
  id: 'submit-btn'
}, 'Click Me');

// Render to DOM
render(button, document.getElementById('root'));
```

### Nesting Elements
```javascript
// Traditional HTML
/*
<div class="card">
  <h2>Title</h2>
  <p>Content</p>
</div>
*/

// Our Framework Way
const card = createElement('div', 
  { class: 'card' },
  createElement('h2', {}, 'Title'),
  createElement('p', {}, 'Content')
);
```

### Adding Events
```javascript
const button = createElement('button', {
  onclick: () => alert('Clicked!'),
  onmouseover: () => console.log('Hover!')
}, 'Interactive Button');
```

### Working with Lists
```javascript
const items = ['Apple', 'Banana', 'Orange'];

const list = createElement('ul', {},
  items.map(item => 
    createElement('li', {}, item)
  )
);
```

## Managing State

### Creating a Store
```javascript
import { createStore } from './framework/core/index.js';

// Initialize store
const store = createStore({
  count: 0,
  theme: 'light'
});

// Update state
function incrementCount() {
  const current = store.getState();
  store.setState({
    ...current,
    count: current.count + 1
  });
}

// Listen for changes
store.subscribe(() => {
  console.log('New state:', store.getState());
});
```

## Building Components

### Simple Component
```javascript
function Button({ text, onClick }) {
  return createElement('button', {
    onclick: onClick,
    class: 'button'
  }, text);
}

// Usage
const myButton = Button({
  text: 'Click Me',
  onClick: () => console.log('Clicked!')
});
```

### Stateful Component
```javascript
function Counter() {
  const store = createStore({ count: 0 });

  function increment() {
    const current = store.getState();
    store.setState({ count: current.count + 1 });
  }

  function decrement() {
    const current = store.getState();
    store.setState({ count: current.count - 1 });
  }

  store.subscribe(() => {
    render(Counter(), document.getElementById('counter'));
  });

  return createElement('div', {},
    createElement('button', { onclick: decrement }, '-'),
    createElement('span', {}, store.getState().count),
    createElement('button', { onclick: increment }, '+')
  );
}
```

## Handling Events

### Event Delegation
```javascript
// Efficient event handling for lists
const todoList = createElement('ul', 
  { 
    onclick: (e) => {
      if (e.target.matches('li')) {
        handleItemClick(e.target.dataset.id);
      }
    }
  },
  todos.map(todo => 
    createElement('li', { 
      'data-id': todo.id 
    }, todo.text)
  )
);
```

### Form Handling
```javascript
const form = createElement('form', {
  onsubmit: (e) => {
    e.preventDefault();
    handleSubmit(e);
  }
},
  createElement('input', {
    type: 'text',
    onchange: (e) => updateValue(e.target.value)
  }),
  createElement('button', { type: 'submit' }, 'Submit')
);
```

## Routing

### Basic Routing
```javascript
const router = createRouter({
  '#/': () => showHomePage(),
  '#/about': () => showAboutPage()
});

// Navigation
createElement('nav', {},
  createElement('a', { 
    onclick: () => router.navigate('#/') 
  }, 'Home'),
  createElement('a', { 
    onclick: () => router.navigate('#/about') 
  }, 'About')
);
```

## Need More Help?

### Getting Started
- [🚀 Quick Start Guide](docs/getting-started.md)
  - Framework basics
  - Your first component
  - Basic concepts

### Core Features
- [💻 Virtual DOM Guide](docs/virtual-dom.md)
  - Creating elements
  - Nesting components
  - Performance tips

- [🎯 Event System](docs/events.md)
  - Event handling
  - Event delegation
  - Best practices

- [📦 State Management](docs/state-management.md)
  - Creating stores
  - Managing state
  - State patterns

- [🛣️ Routing](docs/router.md)
  - Navigation
  - Route handling
  - URL management

### Example
- [📝 Todo MVC Implementation](examples/todoMVC/app.js)
  - Complete source code






