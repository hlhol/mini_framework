# Getting Started with Mini Framework

A step-by-step guide to building your first application.

## Installation

1. Create a new project directory:
```bash
mkdir my-app
cd my-app
```

2. Create a basic HTML file (index.html):
```html
<!DOCTYPE html>
<html>
<head>
    <title>My First App</title>
</head>
<body>
    <div id="root"></div>
    <script type="module" src="app.js"></script>
</body>
</html>
```

3. Create your main app file (app.js):
```javascript
import { createElement, render, createStore } from './framework/core/index.js';

function App() {
  return createElement('h1', {}, 'Hello World!');
}

render(App(), document.getElementById('root'));
```

## Your First Component

### Counter Example
```javascript
// Create a simple counter
function Counter() {
  // Create state for the counter
  const store = createStore({ count: 0 });

  // Subscribe to state changes
  store.subscribe(() => {
    // Re-render when state changes
    render(Counter(), document.getElementById('root'));
  });

  // Create the UI
  return createElement('div', {},
    createElement('h2', {}, `Count: ${store.getState().count}`),
    createElement('button', {
      onclick: () => store.setState({ count: store.getState().count - 1 })
    }, '-'),
    createElement('button', {
      onclick: () => store.setState({ count: store.getState().count + 1 })
    }, '+')
  );
}
```

## Core Concepts

### 1. Creating Elements

HTML way:
```html
<div class="user-card">
  <h2>John Doe</h2>
  <p>Developer</p>
</div>
```

Our Framework way:
```javascript
createElement('div', { class: 'user-card' },
  createElement('h2', {}, 'John Doe'),
  createElement('p', {}, 'Developer')
);
```

### 2. Managing State
```javascript
// Create a store
const store = createStore({
  user: { name: 'John', role: 'Developer' }
});

// Update state
function updateUser(newName) {
  store.setState({
    user: { ...store.getState().user, name: newName }
  });
}

// Listen for changes
store.subscribe(() => {
  console.log('State updated:', store.getState());
});
```

### 3. Handling Events
```javascript
// Create a button with event
createElement('button', {
  onclick: (e) => {
    e.preventDefault();
    handleClick();
  },
  class: 'btn'
}, 'Click Me');
```

### 4. Basic Routing
```javascript
// Set up routes
const router = createRouter({
  '#/': () => showHomePage(),
  '#/about': () => showAboutPage(),
  '#/contact': () => showContactPage()
});

// Navigation
createElement('nav', {},
  createElement('button', {
    onclick: () => router.navigate('#/')
  }, 'Home'),
  createElement('button', {
    onclick: () => router.navigate('#/about')
  }, 'About')
);
```

## How Our Framework Works

Our framework uses DOM abstraction to represent HTML elements as JavaScript objects:

```javascript
// HTML Structure
<div class="user-card">
  <h2>John Doe</h2>
  <p>Developer</p>
</div>

// Framework Representation (Internal)
{
  tag: 'div',
  attrs: { class: 'user-card' },
  children: [
    {
      tag: 'h2',
      attrs: {},
      children: ['John Doe']
    },
    {
      tag: 'p',
      attrs: {},
      children: ['Developer']
    }
  ]
}

// Framework Usage
createElement('div', { class: 'user-card' },
  createElement('h2', {}, 'John Doe'),
  createElement('p', {}, 'Developer')
);
```

This abstraction allows us to:
1. Efficiently update only what changes
2. Keep track of element relationships
3. Handle events and state updates smoothly

## Building a Complete App

Let's build a simple todo app:

```javascript
function TodoApp() {
  // Create store
  const store = createStore({
    todos: [],
    inputValue: ''
  });

  // Add todo
  function addTodo(text) {
    const currentState = store.getState();
    store.setState({
      todos: [...currentState.todos, { text, completed: false }],
      inputValue: ''
    });
  }

  // Toggle todo
  function toggleTodo(index) {
    const currentState = store.getState();
    const newTodos = currentState.todos.map((todo, i) => 
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    store.setState({ ...currentState, todos: newTodos });
  }

  // Create UI
  return createElement('div', { class: 'todo-app' },
    // Input field
    createElement('input', {
      value: store.getState().inputValue,
      onchange: (e) => store.setState({
        ...store.getState(),
        inputValue: e.target.value
      }),
      onkeypress: (e) => {
        if (e.key === 'Enter') {
          addTodo(e.target.value);
        }
      }
    }),
    // Todo list
    createElement('ul', {},
      store.getState().todos.map((todo, index) =>
        createElement('li', {
          onclick: () => toggleTodo(index),
          style: todo.completed ? 'text-decoration: line-through;' : ''
        }, todo.text)
      )
    )
  );
}

// Render app
render(TodoApp(), document.getElementById('root'));
```

## Next Steps

1. Try building more complex components
2. Explore state management patterns
3. Add routing to your application
4. Learn about event delegation

### Further Reading
- [Virtual DOM Guide](virtual-dom.md)
- [State Management](state-management.md)
- [Event System](events.md)
- [Router Guide](router.md)

### Example Apps
- [Todo MVC Implementation](../examples/todoMVC/app.js)
