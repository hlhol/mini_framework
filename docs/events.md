# Event Management Guide

Learn how to handle events effectively using our framework's event management system.

## Event System Architecture

```mermaid
graph TD
    subgraph EventSystem["How Event Management Works"]
        Space(((" ")))
        Space ~~~ Event
        Event[("DOM Event")] --> |"addEvent()"| Handler["Event Handler"]
        Handler --> |"Delegate"| Listener["Event Listener"]
        Listener --> |"Handle"| Action["User Action"]
        Action --> |"Update"| State["State Change"]
    end
    
    style Event fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Handler fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Listener fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Action fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style EventSystem fill:#263238,stroke:#fff,stroke-width:1px
    style Space fill:none,stroke:none
```

## Basic Usage

### Traditional Event Handling
```javascript
// Traditional way of adding event listeners
const button = document.querySelector('button');
button.addEventListener('click', () => {
  console.log('Button clicked!');
});

// Traditional form handling
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('Form submitted');
});

// Traditional input handling
const input = document.querySelector('input');
input.addEventListener('input', (e) => {
  console.log('Input value:', e.target.value);
});
```

### Framework Way
```javascript
// Adding an event listener
addEvent(button, 'click', () => {
  console.log('Button clicked!');
});

// Example from Todo App
addEvent(input, 'keypress', (e) => {
  if (e.key === 'Enter') {
    createTodo(e.target.value);
    e.target.value = '';
  }
});
```

### Key Differences
```javascript
// Traditional: Multiple listeners on same element
button.addEventListener('click', handler1);
button.addEventListener('click', handler2);

// Framework: Simplified event management
addEvent(button, 'click', handler1);
addEvent(button, 'click', handler2);

// Traditional: Manual cleanup needed
button.removeEventListener('click', handler);

// Framework: Automatic cleanup when element is removed
// No manual cleanup needed
```

### Benefits of Framework Approach
- Simplified API
- Automatic event cleanup
- Built-in event delegation
- Better performance through centralized management

## Event Delegation

```mermaid
graph TD
    subgraph Delegation["Event Delegation Process"]
        Space(((" ")))
        Space ~~~ Parent
        Parent["Parent Element"] --> |"Listen"| Event["Event Occurs"]
        Event --> |"Bubble Up"| Check["Check Target"]
        Check --> |"Match"| Handler["Run Handler"]
    end
    
    style Parent fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Event fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Check fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Handler fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Delegation fill:#263238,stroke:#fff,stroke-width:1px
    style Space fill:none,stroke:none
```

### Event Delegation Example

```javascript
// From Todo App - Handling todo item events
addEvent(todoList, 'click', (e) => {
  if (e.target.matches('.delete-btn')) {
    const index = e.target.closest('li').dataset.index;
    removeTodo(index);
  }
});
```

## Common Event Types

```mermaid
graph TD
    subgraph EventTypes["Common Events"]
        Space(((" ")))
        Space ~~~ Events
        Events["Events"] --> Mouse["Mouse Events"]
        Events --> Keyboard["Keyboard Events"]
        Events --> Form["Form Events"]
        
        Mouse --> |"click/dblclick"| M1["onClick/onDblClick"]
        Mouse --> |"mouseenter/leave"| M2["onMouseEnter/Leave"]
        
        Keyboard --> |"keypress"| K1["onKeyPress"]
        Keyboard --> |"keyup/down"| K2["onKeyUp/Down"]
        
        Form --> |"submit"| F1["onSubmit"]
        Form --> |"input/change"| F2["onInput/onChange"]
    end
    
    style Events fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Mouse fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Keyboard fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Form fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style EventTypes fill:#263238,stroke:#fff,stroke-width:1px
    style Space fill:none,stroke:none
```

## Event Handling Examples

### Basic Event Handling
```javascript
// Button click
addEvent(button, 'click', handleClick);

// Input changes
addEvent(input, 'input', (e) => {
  updateValue(e.target.value);
});

// Form submission
addEvent(form, 'submit', (e) => {
  e.preventDefault();
  submitForm();
});
```

### Event with State Updates
```javascript
// From Todo App - Toggle todo completion
addEvent(checkbox, 'change', (e) => {
  const currentState = store.getState();
  const index = e.target.dataset.index;
  changeState(index);
});
```

## Best Practices

```mermaid
graph TD
    subgraph Practices["Event Handling Best Practices"]
        Space(((" ")))
        Space ~~~ Best
        Best["Best Practices"] --> Delegate["Use Event Delegation"]
        Best --> Clean["Clean Up Listeners"]
        Best --> Prevent["Prevent Default When Needed"]
        Best --> Debounce["Debounce When Needed"]
    end
    
    style Best fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Delegate fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Clean fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Prevent fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Debounce fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Practices fill:#263238,stroke:#fff,stroke-width:1px
    style Space fill:none,stroke:none
```

1. **Use Event Delegation**
   - Attach listeners to parent elements
   - Handle events for dynamic children
   - Improve performance

2. **Clean Up Event Listeners**
   - Remove listeners when elements are removed
   - Prevent memory leaks
   - Keep the app performant

3. **Handle Events Efficiently**
   - Use appropriate event types
   - Prevent default behavior when needed
   - Consider debouncing for frequent events

Need more help? Check our other documentation:
- [Getting Started Guide](getting-started.md)
- [State Management](state-management.md)
- [Virtual DOM](virtual-dom.md)