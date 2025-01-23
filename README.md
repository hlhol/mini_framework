# Lightweight JavaScript Framework

A minimalist JavaScript framework for building modern web applications with virtual DOM, state management, and routing capabilities.

## Framework Overview

```mermaid
graph TD
    subgraph Framework Architecture
        direction LR
        C[Components] --> V[Virtual DOM]
        V --> D[Real DOM]
        S[Store] --> V
        E[Events] --> S
        R[Router] --> C
    end
    
    style C fill:#f9f,stroke:#333,stroke-width:2px
    style V fill:#bbf,stroke:#333,stroke-width:2px
    style D fill:#bfb,stroke:#333,stroke-width:2px
    style S fill:#fbb,stroke:#333,stroke-width:2px
    style E fill:#fff,stroke:#333,stroke-width:2px
    style R fill:#ffe,stroke:#333,stroke-width:2px
```

## Features

- 🌳 Virtual DOM implementation
- 🎯 Event delegation system
- 📦 State management
- 🛣️ Client-side routing
- 🧩 Component-based architecture
- 📝 Declarative syntax

## Interactive Examples

### Counter Demo
```mermaid
graph TD
    subgraph Counter
        direction LR
        M["-"] --> V["0"]
        V --> P["+"]
    end
    style M fill:#f9f,stroke:#333,stroke-width:2px
    style V fill:#fff,stroke:#333,stroke-width:2px
    style P fill:#f9f,stroke:#333,stroke-width:2px
```

### Router Demo
```mermaid
graph TD
    subgraph Navigation
        direction LR
        H[Home] --- A[About]
    end
    subgraph Content
        P[Page Content]
    end
    Navigation --> Content
    
    style H fill:#bbf,stroke:#333,stroke-width:2px
    style A fill:#bbf,stroke:#333,stroke-width:2px
    style P fill:#fff,stroke:#333,stroke-width:2px
```

## Documentation

### Getting Started
- [Getting Started Guide](docs/getting-started.md) - Start here for a quick introduction
- [Core Concepts](docs/doc.md) - Learn about the framework's fundamentals

### Core Features
- [Virtual DOM](docs/virtual-dom.md) - Understanding the Virtual DOM implementation
- [Component Guide](docs/components.md) - Learn about component creation and composition
- [Event System](docs/events.md) - Event handling and management
- [State Management](docs/state-management.md) - Managing application state
- [Router Guide](docs/router.md) - Client-side routing

### Reference
- [API Reference](docs/api-reference.md) - Complete API documentation

## Quick Start

```javascript
import { createElement, render, createStore } from './src/core/index.js';

// Create an element
const app = createElement('div', { class: 'app' },
  createElement('h1', {}, 'Hello World'),
  createElement('button', {
    onClick: () => console.log('Clicked!')
  }, 'Click me')
);

// Render to DOM
render(app, document.getElementById('root'));
```

## How It Works

```mermaid
sequenceDiagram
    participant App as Application
    participant Store as State Store
    participant VDOM as Virtual DOM
    participant DOM as Real DOM
    
    App->>Store: Update State
    Store-->>App: Notify Changes
    App->>VDOM: Create Elements
    VDOM->>VDOM: Diff Changes
    VDOM->>DOM: Update Only Changes
    DOM-->>App: Trigger Events
```

## Core Concepts

### 1. Component System

```mermaid
graph TD
    subgraph Component Lifecycle
        C[Create Component] --> R[Render]
        R --> U[Update]
        U --> D[Destroy]
        
        S[State Change] --> U
        E[Event] --> S
    end
```

### 2. State Management

```mermaid
stateDiagram-v2
    [*] --> Store: Initialize
    Store --> Components: Subscribe
    Components --> Store: Update
    Store --> VirtualDOM: Trigger Update
    VirtualDOM --> RealDOM: Patch Changes
```

### 3. Event System

```mermaid
flowchart LR
    E[DOM Event] --> R[Registry]
    R --> H[Handlers]
    H --> S[State]
    S --> U[UI Update]
    U --> DOM[New DOM]
```

### 4. Routing

```mermaid
flowchart TD
    U[URL Change] --> R[Router]
    R --> M[Match Route]
    M --> C[Load Component]
    C --> V[Virtual DOM]
    V --> D[Display View]
```

## Project Structure

```
src/
  ├── core/
  │   ├── dom.js         # Virtual DOM implementation
  │   ├── eventManagement.js # Event handling system
  │   ├── router.js      # Client-side routing
  │   ├── state.js       # State management
  │   └── index.js       # Main exports
  │
docs/
  ├── getting-started.md # Quick start guide
  ├── doc.md            # Core documentation
  ├── virtual-dom.md    # Virtual DOM guide
  ├── components.md     # Component guide
  ├── events.md         # Event system guide
  ├── state-management.md # State management guide
  ├── router.md         # Router guide
  └── api-reference.md  # Complete API reference
```

## Examples

### Counter Component
```javascript
function Counter() {
  const store = createStore({ count: 0 });

  return createElement('div', {},
    createElement('button', {
      onClick: () => store.setState({ count: store.getState().count - 1 })
    }, '-'),
    createElement('span', {}, store.getState().count),
    createElement('button', {
      onClick: () => store.setState({ count: store.getState().count + 1 })
    }, '+')
  );
}
```

### Simple Router
```javascript
const router = createRouter({
  '/': () => render(HomePage(), root),
  '/about': () => render(AboutPage(), root)
});

// Navigate programmatically
router.navigate('/about');
```

### State Management
```javascript
const store = createStore({ user: null });

store.subscribe(state => {
  console.log('State updated:', state);
});

store.setState({ user: { name: 'John' } });
```




