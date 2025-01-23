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
graph TD
    subgraph Process["Application Flow"]
        direction LR
        App[Application] --> |1. Update State| Store[State Store]
        Store --> |2. Notify| App
        App --> |3. Create| VDOM[Virtual DOM]
        VDOM --> |4. Diff| VDOM
        VDOM --> |5. Patch| DOM[Real DOM]
        DOM --> |6. Events| App
    end

    style App fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Store fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style VDOM fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style DOM fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Process fill:#263238,stroke:#fff,stroke-width:1px
```

## Core Concepts

### 1. Component System

```mermaid
graph TD
    subgraph Lifecycle["Component Lifecycle"]
        direction TB
        Init[/"Initialize"/] --> Create[("Create")]
        Create --> Render[("Render")]
        Render --> Mount[/"Mount"/]
        Mount --> Update[("Update")]
        Update --> |"Props/State Change"| Render
        Update --> Unmount[/"Unmount"/]
        
        Events[/"Events"/] --> Update
        State[/"State Change"/] --> Update
    end

    style Init fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Create fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Render fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Mount fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Unmount fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Events fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Lifecycle fill:#263238,stroke:#fff,stroke-width:1px
```

### 2. State Management

```mermaid
graph LR
    subgraph StateFlow["State Management Flow"]
        direction TB
        Action[/"Action"/] --> Store[("Store")]
        Store --> State[("Current State")]
        State --> Subs["Subscribers"]
        Subs --> VDOM["Virtual DOM"]
        VDOM --> DOM["Real DOM"]
        
        %% Circular flow
        DOM --> |"User Interaction"| Action
    end

    style Action fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Store fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Subs fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
    style VDOM fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style DOM fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style StateFlow fill:#263238,stroke:#fff,stroke-width:1px
```

### 3. Event System

```mermaid
graph TB
    subgraph EventFlow["Event System Flow"]
        direction LR
        UI[/"User Interaction"/] --> Event["DOM Event"]
        Event --> Registry["Event Registry"]
        Registry --> Handler["Event Handler"]
        Handler --> Action["Action"]
        Action --> State["State Update"]
        State --> Update["UI Update"]
        
        %% Notes
        note1["Centralized Event Management"]
        note2["Efficient Event Delegation"]
        note3["Automatic Cleanup"]
    end

    style UI fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Event fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Registry fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
    style Handler fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Action fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style EventFlow fill:#263238,stroke:#fff,stroke-width:1px
```

### 4. Routing

```mermaid
graph TB
    subgraph RouterFlow["Routing System"]
        direction TB
        URL[/"URL Change"/] --> Router["Router"]
        Router --> Match["Route Matching"]
        Match --> Load["Load Component"]
        Load --> Render["Render View"]
        
        History["History API"] --> URL
        Links["Link Clicks"] --> URL
        
        %% Notes
        note1["Client-side Navigation"]
        note2["History Management"]
        note3["Dynamic Routing"]
    end

    style URL fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Router fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Match fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
    style Load fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Render fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style History fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Links fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style RouterFlow fill:#263238,stroke:#fff,stroke-width:1px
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




