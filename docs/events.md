# Event Management System

A comprehensive guide to our event handling system and its implementation.

## System Overview

```mermaid
graph TD
    subgraph EventSystem["Event Management System"]
        Registry["Event Registry"] --> Handler["Event Handler"]
        Handler --> Delegate["Event Delegation"]
        
        Add["addEvent()"] --> Registry
        Remove["removeEvent()"] --> Registry
        Trigger["triggerEvent()"] --> Handler
    end
    
    style Registry fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Handler fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Delegate fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Add fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Remove fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Trigger fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
```

## Core Implementation

```javascript
// Core event registry
const eventRegistry = new Map();

// Adding events
function addEvent(element, event, handler) {
    const handlerId = Symbol();
    
    if (!eventRegistry.has(event)) {
        eventRegistry.set(event, []);
    }

    eventRegistry.get(event).push({
        element,
        handlerId,
        handler
    });
    
    return handlerId;
}

// Removing events
function removeEvent(element, event, handlerId) {
    if (!eventRegistry.has(event)) return;
    
    const handlers = eventRegistry.get(event);
    const index = handlers.findIndex(h => 
        h.element === element && h.handlerId === handlerId
    );
    
    if (index !== -1) {
        handlers.splice(index, 1);
    }
}

// Triggering events
function triggerEvent(event, e) {
    if (eventRegistry.has(event)) {
        eventRegistry.get(event).forEach(({ element, handler }) => {
            if (element === e.target) {
                handler.call(element, e);
            }
        });
    }
}
```

## Usage Examples

### Traditional vs Framework Approach

```javascript
// Traditional way
const button = document.querySelector('button');
button.addEventListener('click', () => {
    console.log('Clicked!');
});

// Our framework way
createElement('button', {
    onclick: () => console.log('Clicked!')
}, 'Click Me');

// Behind the scenes, our framework calls:
addEvent(buttonElement, 'click', handler);
```

### Event Delegation Example

```javascript
// Handling multiple child elements
createElement('ul', { class: 'todo-list' },
    items.map(item => createElement('li', {
        onclick: (e) => handleItemClick(e, item.id),
        class: 'todo-item'
    }, item.text))
);

// Event delegation in our system
addEvent(parentElement, 'click', (e) => {
    if (e.target.matches('.todo-item')) {
        handleItemClick(e);
    }
});
```

## Event Flow Process

```mermaid
graph LR
    subgraph Flow["Event Flow"]
        DOM["DOM Event"] --> Registry["Event Registry"]
        Registry --> Match["Match Handler"]
        Match --> Execute["Execute Handler"]
        Execute --> Cleanup["Auto Cleanup"]
    end
    
    style DOM fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Registry fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Match fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Execute fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Cleanup fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
```

## Common Event Patterns

### Form Events
```javascript
createElement('form', {
    onsubmit: (e) => {
        e.preventDefault();
        handleSubmit(e);
    }
}, [
    createElement('input', {
        onchange: (e) => handleChange(e.target.value)
    })
]);
```

### Dynamic Content Events
```javascript
// Handle dynamic content with delegation
addEvent(container, 'click', (e) => {
    if (e.target.matches('.dynamic-button')) {
        handleDynamicButton(e);
    }
});
```

## Best Practices

```mermaid
graph TD
    subgraph Practices["Best Practices"]
        Delegate["Use Delegation"] --> Clean["Clean Events"]
        Clean --> Simple["Simple Handlers"]
        Simple --> Memory["Memory Management"]
    end
    
    style Delegate fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Clean fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Simple fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Memory fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
```

### 1. Event Delegation
```javascript
// Good - One handler for multiple items
addEvent(parentList, 'click', handleClick);

// Avoid - Multiple handlers
items.forEach(item => {
    addEvent(item, 'click', handleClick);
});
```

### 2. Cleanup
```javascript
// Good - Clean up when done
const handlerId = addEvent(element, 'click', handler);
removeEvent(element, 'click', handlerId);

// Our framework handles this automatically
```

## Performance Tips

### 1. Event Throttling
```javascript
function throttleEvent(handler, delay) {
    let lastCall = 0;
    return function(...args) {
        const now = Date.now();
        if (now - lastCall >= delay) {
            handler.apply(this, args);
            lastCall = now;
        }
    };
}

// Usage
addEvent(element, 'scroll', throttleEvent(() => {
    console.log('Scrolling...');
}, 100));
```

### 2. Event Debouncing
```javascript
function debounceEvent(handler, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            handler.apply(this, args);
        }, delay);
    };
}

// Usage
addEvent(searchInput, 'input', debounceEvent(() => {
    performSearch();
}, 300));
```

## Debug Helpers

```javascript
// Debug event registry
function debugEvents() {
    console.log('Current Event Registry:');
    eventRegistry.forEach((handlers, event) => {
        console.log(`Event: ${event}`);
        console.log('Handlers:', handlers);
    });
}

// Track event flow
function trackEvent(element, event, handler) {
    return addEvent(element, event, (...args) => {
        console.log(`Event ${event} triggered on`, element);
        handler(...args);
    });
}
```

Need more help? Check related docs:
- [Getting Started](getting-started.md)
- [Virtual DOM](virtual-dom.md)
- [State Management](state-management.md)