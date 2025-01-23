# Getting Started with Our Framework

Welcome! This guide will help you build web applications using our lightweight JavaScript framework. Let's start with the basics.

## Framework Overview

```mermaid
graph TD
    subgraph Framework["What Our Framework Does"]
        Space(((" ")))
        Space ~~~ Core
        Core["Core Features"] --> DOM["Virtual DOM"]
        Core --> State["State Management"]
        Core --> Events["Event Handling"]
        Core --> Router["Routing"]
        
        DOM --> Render["Fast Rendering"]
        State --> Update["Easy Updates"]
        Events --> Handle["Event Management"]
        Router --> Nav["Page Navigation"]
    end
    
    style Core fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style DOM fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Events fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Router fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Framework fill:#263238,stroke:#fff,stroke-width:1px
    style Space fill:none,stroke:none
```

## Quick Start

1. First, import what you need:
```javascript
import { 
  createElement, 
  render, 
  createRouter, 
  createStore 
} from '/src/core/index.js';
```

2. Create your first component:
```javascript
function HelloWorld() {
  return createElement('div', { class: 'greeting' },
    createElement('h1', {}, 'Hello World!')
  );
}

// Render it to the page
render(HelloWorld(), document.getElementById('root'));
```

## Understanding DOM Structure

### Traditional HTML Way
```html
<div class="nameSubm">
  <input type="text" placeholder="Insert Name" />
  <input type="submit" placeholder="Submit" />
</div>
```

### JSON Structure (How DOM is represented)
```json
{
  "tag": "div",
  "attrs": {
    "class": "nameSubm"
  },
  "children": [
    {
      "tag": "input",
      "attrs": {
        "type": "text",
        "placeholder": "Insert Name"
      }
    },
    {
      "tag": "input",
      "attrs": {
        "type": "submit",
        "placeholder": "Submit"
      }
    }
  ]
}
```

### Our Framework Way
```javascript
function NameSubmit() {
  return createElement('div', 
    { class: 'nameSubm' },
    createElement('input', {
      type: 'text',
      placeholder: 'Insert Name'
    }),
    createElement('input', {
      type: 'submit',
      placeholder: 'Submit',
      onclick: () => handleSubmit()
    })
  );
}

// Render to page
render(NameSubmit(), document.getElementById('root'));
```

### Adding Interactivity
```javascript
function NameSubmit() {
  const store = createStore({ name: '' });

  const handleSubmit = () => {
    console.log('Submitted name:', store.getState().name);
  };

  return createElement('div', 
    { class: 'nameSubm' },
    createElement('input', {
      type: 'text',
      placeholder: 'Insert Name',
      value: store.getState().name,
      oninput: (e) => store.setState({ name: e.target.value })
    }),
    createElement('input', {
      type: 'submit',
      placeholder: 'Submit',
      onclick: handleSubmit
    })
  );
}
```

This example shows how our framework:
- Converts HTML-like structure into JavaScript
- Adds state management
- Handles events
- Creates reusable components

## Building Components

```mermaid
graph TD
    subgraph Components["How Components Work"]
        Space(((" ")))
        Space ~~~ Create
        Create["createElement"] --> Element["Create Element"]
        Element --> Props["Add Properties"]
        Props --> Children["Add Children"]
        Children --> Render["Render to DOM"]
    end
    
    style Create fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Element fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Props fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Children fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Render fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Components fill:#263238,stroke:#fff,stroke-width:1px
    style Space fill:none,stroke:none
```

### Example Component (from Todo App)
```javascript
function header() {
  return createElement(
    'div',
    { class: 'header mb-6' },
    createElement(
      'div',
      { class: 'title text-4xl font-bold mb-6' },
      createElement('h1', {}, 'Todo App')
    ),
    createElement('input', {
      class: 'todoInput',
      type: 'text',
      placeholder: 'What needs to be done?',
      onkeypress: (e) => {
        if (e.key === 'Enter') {
          createTodo(e.target.value);
          e.target.value = '';
        }
      }
    })
  );
}
```

## Managing State

```mermaid
graph LR
    subgraph State["How State Works"]
        Space(((" ")))
        Space ~~~ Store
        Store["Create Store"] --> Init["Set Initial State"]
        Init --> Update["Update State"]
        Update --> View["View Updates"]
        View --> Store
    end
    
    style Store fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Init fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style View fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#263238,stroke:#fff,stroke-width:1px
    style Space fill:none,stroke:none
```

### State Example
```javascript
// Create a store
const initialState = {
  todos: [],
  filter: 'all',
  editing: null
};

const store = createStore(initialState);

// Update state
const createTodo = (text) => {
  const currentState = store.getState();
  if (text === '') return;
  
  currentState.todos.push({
    text: text,
    filter: 'active',
    editing: null
  });
  store.setState(currentState);
};

// Listen for changes
store.subscribe(() => {
  TodoApp(); // Re-render when state changes
});
```

## Handling Events

```mermaid
graph TD
    subgraph Events["Event Handling"]
        Space(((" ")))
        Space ~~~ User
        User["User Action"] --> Event["Trigger Event"]
        Event --> Handle["Handle Event"]
        Handle --> Update["Update State"]
        Update --> Render["Update View"]
    end
    
    style User fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Event fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Handle fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Render fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Events fill:#263238,stroke:#fff,stroke-width:1px
    style Space fill:none,stroke:none
```

### Event Example
```javascript
createElement('button', {
  onclick: () => createTodo(input.value),
  class: 'add-button'
}, 'Add Todo');
```

## Routing

```mermaid
graph TD
    subgraph Router["Page Routing"]
        Space(((" ")))
        Space ~~~ URL
        URL["URL Changes"] --> Route["Match Route"]
        Route --> View["Show View"]
        View --> State["Update State"]
    end
    
    style URL fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Route fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style View fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Router fill:#263238,stroke:#fff,stroke-width:1px
    style Space fill:none,stroke:none
```

### Router Example
```javascript
const router = createRouter({
  '#/': () => setFilter('all'),
  '#/active': () => setFilter('active'),
  '#/completed': () => setFilter('completed')
});
```

## Next Steps
- Try building a simple counter app
- Check out the [Todo App Example](examples/todoMVC/app.js)
- Learn more about [State Management](state-management.md)
- Explore [Event Handling](events.md)
- Read about the [Virtual DOM](virtual-dom.md) 