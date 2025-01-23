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
    
    style C fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style V fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style D fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style S fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style E fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style R fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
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
    style M fill:#FF5722,stroke:#fff,stroke-width:2px,color:#fff
    style V fill:#03A9F4,stroke:#fff,stroke-width:2px,color:#fff
    style P fill:#FF5722,stroke:#fff,stroke-width:2px,color:#fff
```

### Router Demo
```mermaid
graph TD
    subgraph NAV[Navigation]
        direction LR
        H[Home] --- A[About]
    end
    subgraph CONTENT[Content]
        P[Page Content]
    end
    H --> P
    A --> P
    
    style H fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style A fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style P fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style NAV fill:#263238,stroke:#fff,stroke-width:1px
    style CONTENT fill:#263238,stroke:#fff,stroke-width:1px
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
    
    %% Styling participants
    style App fill:#4CAF50,stroke:#fff,color:#fff
    style Store fill:#FF9800,stroke:#fff,color:#fff
    style VDOM fill:#2196F3,stroke:#fff,color:#fff
    style DOM fill:#9C27B0,stroke:#fff,color:#fff
    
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
    subgraph Component_Lifecycle[Component Lifecycle]
        C[Create Component] --> R[Render]
        R --> U[Update]
        U --> D[Destroy]
        
        S[State Change] --> U
        E[Event] --> S
    end
    style C fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style R fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style U fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style D fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style S fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
    style E fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Component_Lifecycle fill:#263238,stroke:#fff,stroke-width:1px
```

### 2. State Management

```mermaid
stateDiagram-v2
    [*] --> Store: Initialize
    Store --> Components: Subscribe
    Components --> Store: Update
    Store --> VirtualDOM: Trigger Update
    VirtualDOM --> RealDOM: Patch Changes
    
    state Store {
      color: #FF9800
    }
    state Components {
      color: #4CAF50
    }
    state VirtualDOM {
      color: #2196F3
    }
    state RealDOM {
      color: #9C27B0
    }
```

### 3. Event System

```mermaid
flowchart LR
    E[DOM Event] --> R[Registry]
    R --> H[Handlers]
    H --> S[State]
    S --> U[UI Update]
    U --> DOM[New DOM]
    
    style E fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style R fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
    style H fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style S fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style U fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style DOM fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
```

### 4. Routing

```mermaid
flowchart TD
    U[URL Change] --> R[Router]
    R --> M[Match Route]
    M --> C[Load Component]
    C --> V[Virtual DOM]
    V --> D[Display View]
    
    style U fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style R fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
    style M fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style C fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style V fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style D fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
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




