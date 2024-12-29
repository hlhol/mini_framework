# Events System Documentation

Simple event handling system.

## Basic Usage

```javascript
import { addEvent, removeEvent } from './events.js';

// Add a click event
addEvent(button, 'click', () => {
  console.log('Button clicked!');
});

// Add with event data
addEvent(input, 'change', (e) => {
  console.log('Input value:', e.target.value);
});

// Remove event
removeEvent(button, 'click', handleClick);
```

## API Reference

### `addEvent(element, eventName, handler)`
Adds an event listener to an element.
- `element`: DOM element
- `eventName`: Event type (e.g., 'click', 'change')
- `handler`: Event handler function

### `removeEvent(element, eventName, handler)`
Removes an event listener from an element. 