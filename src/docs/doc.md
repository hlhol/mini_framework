# Mini-Framework Documentation

Welcome to our Mini-Framework! Let's explore how to build powerful web applications using our tools.

## Core Features

Our framework provides essential tools for modern web development:
- Event Management System
- IndexedDB Integration
- DOM Manipulation
- Event Handling

## Event Management System

The event system allows you to handle both native and custom events efficiently.

### Adding Events
```javascript
import { addEvent } from './eventManagement.js';

// Basic button click
const button = document.querySelector('#myButton');
const handlerId = addEvent(button, 'click', () => {
  console.log('Button clicked!');
});

// Form input handling
const input = document.querySelector('#myInput');
addEvent(input, 'change', (e) => {
  console.log('New value:', e.target.value);
});
```
### Removing Events
```javascript
import { removeEvent } from './eventManagement.js';

// Store handler ID when adding event
const clickHandler = addEvent(button, 'click', handleClick);

// Remove when needed
removeEvent(button, 'click', clickHandler);
```
### Data Management with TodoDB

Our TodoDB system provides a powerful interface to IndexedDB.

#### Basic Operations

#### Initialize Database
```javascript
import { TodoDB } from './db.js';

// Auto-initializes when needed
const db = await TodoDB.init();
```
#### Create Todo
```javascript
const todo = {
  id: Date.now(),
  title: 'Learn Framework',
  completed: false
};
await TodoDB.addTodo(todo);
```
#### Read All Todos
```javascript
const todos = await TodoDB.getAllTodos();
console.log(todos);
```
#### Update Todo
```javascript
const updatedTodo = {
  id: existingId,
  title: 'Master Framework',
  completed: true
};
await TodoDB.updateTodo(updatedTodo);
```
#### Delete Todo
```javascript
await TodoDB.deleteTodo(existingId);
```
### Working with DOM Elements

#### Creating Elements
```javascript
const container = document.createElement('div');
container.className = 'todo-container';

const title = document.createElement('h1');
title.textContent = 'Todo List';
```
#### Nesting Elements
```javascript
const list = document.createElement('ul');
const item = document.createElement('li');
item.textContent = 'First Todo';

list.appendChild(item);
container.appendChild(title);
container.appendChild(list);
document.body.appendChild(container);
```
#### Adding Attributes
```javascript
const input = document.createElement('input');
input.setAttribute('type', 'text');
input.setAttribute('placeholder', 'New Todo');
input.setAttribute('id', 'todoInput');
```
### Framework Design Principles

#### Event System
Unique handler IDs for precise event management,
Consistent API across event types,
Memory-efficient event cleanup.

#### Database layer
Asynchronous operations,
Transaction-based data integrity,
Automatic versioning,
Offline-first capability.

#### Best Practices
1. Use handler IDs for removable events
2. Implement error handling for database operations
3. Structure DOM elements logically
4. Keep event handlers focused
5. Use async/await for database operations

### Quick Start Example
```javascript
import { TodoDB } from './db.js';
import { addEvent } from './eventManagement.js';

async function initTodoApp() {
  // Initialize DB
  await TodoDB.init();

  // Create UI elements
  const input = document.createElement('input');
  const addButton = document.createElement('button');
  addButton.textContent = 'Add Todo';

  // Add event listener
  addEvent(addButton, 'click', async () => {
    const todo = {
      id: Date.now(),
      title: input.value,
      completed: false
    };
    await TodoDB.addTodo(todo);
    input.value = '';
  });

  // Display todos
  const todos = await TodoDB.getAllTodos();
  console.log('Current todos:', todos);
}

initTodoApp();
```
