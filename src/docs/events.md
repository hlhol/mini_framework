# Event Management System Documentation

Simple event management system.

## Basic Usage

```javascript
import { addEvent, removeEvent, triggerEvent } from './eventManagement.js';

// Add a click event
const button = document.querySelector('button');
const handlerId = addEvent(button, 'click', () => {
  console.log('Button clicked!');
});

// Add with event data
const input = document.querySelector('input');
addEvent(input, 'change', (e) => {
  console.log('Input value:', e.target.value);
});

// Remove event using handlerId
removeEvent(button, 'click', handlerId);

// Trigger a custom event
triggerEvent('customEvent', { detail: 'This is a custom event detail' });
```

## API Reference

### `addEvent(element, eventName, handler)`
Adds an event listener to an element and returns a unique `handlerId` for that event.
- `element`: DOM element
- `eventName`: Event type (e.g., 'click', 'change')
- `handler`: Event handler function
- **Returns**: A unique identifier for the handler, which can be used to remove the event later.

#### Example
```javascript
const button = document.querySelector('button');
const handlerId = addEvent(button, 'click', () => {
  console.log('Button clicked!');
});

// Later, to remove the event
removeEvent(button, 'click', handlerId);
```

### `removeEvent(element, eventName, handlerId)`
Removes an event listener from an element using the unique `handlerId`.
- `element`: DOM element
- `eventName`: Event type (e.g., 'click', 'change')
- `handlerId`: The unique identifier returned by `addEvent`.

#### Example
```javascript
const button = document.querySelector('button');
const handlerId = addEvent(button, 'click', () => {
  console.log('Button clicked!');
});

// Remove the event using handlerId
removeEvent(button, 'click', handlerId);
```

### `triggerEvent(eventName, detail)`
Triggers a custom event programmatically.
- `eventName`: The name of the event to trigger.
- `detail`: An optional object containing additional data to pass with the event.

#### Example
```javascript
// Trigger a custom event with key-value pairs
const customData = { action: 'save', status: 'success' };
triggerEvent('dataSaved', customData);

// Listen for the custom event
addEvent(document, 'dataSaved', (e) => {
  console.log('Data saved event triggered:', e.detail);
});
```

## Additional Examples

### Example 1: Using Regular Key-Value Pairs
You can trigger events with custom data using key-value pairs.

```javascript
// Trigger a custom event with key-value pairs
const customData = { action: 'save', status: 'success' };
triggerEvent('dataSaved', customData);

// Listen for the custom event
addEvent(document, 'dataSaved', (e) => {
  console.log('Data saved event triggered:', e.detail);
});
```

### Example 2: Using DOM Elements
You can add events to various DOM elements and handle them accordingly.

```javascript
const form = document.querySelector('form');
const submitHandlerId = addEvent(form, 'submit', (e) => {
  e.preventDefault(); // Prevent the default form submission
  console.log('Form submitted:', e.target);
});

// Later, if needed, remove the submit event
removeEvent(form, 'submit', submitHandlerId);
```

### Example 3: Custom Event with Additional Data
You can trigger a custom event and pass additional data to it.

```javascript
const button = document.querySelector('#myButton');

// Add a listener for the custom event
addEvent(document, 'myCustomEvent', (e) => {
  console.log('Custom event triggered with data:', e.detail);
});

// Trigger the custom event with additional data
triggerEvent('myCustomEvent', { message: 'Hello, World!', timestamp: Date.now() });
``` 