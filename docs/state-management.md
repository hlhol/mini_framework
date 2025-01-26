# State Management System

Learn how our framework manages application state efficiently.

## How State Works

```mermaid
graph TD
    subgraph StateSystem["State Management System"]
        Create["createStore()"] --> Init["Initial State"]
        Init --> Subscribe["Subscribe to Changes"]
        Subscribe --> Update["Update State"]
        Update --> Notify["Notify Subscribers"]
        Notify --> Rerender["Re-render UI"]
    end
    
    style Create fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Init fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Subscribe fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Notify fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Rerender fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
```

## Basic Usage

### Traditional JS State Management
```javascript
// Traditional way - Global variables
let count = 0;
let todos = [];
let userPreferences = {};

// Update state
count++;
todos.push(newTodo);
userPreferences.theme = 'dark';

// Update UI manually
updateUI();
```

### Our Framework's Way
```javascript
// Create store with initial state
const store = createStore({
  count: 0,
  todos: [],
  userPreferences: {}
});

// Subscribe to changes
store.subscribe(() => {
  console.log('State updated:', store.getState());
  updateUI();
});

// Update state
store.setState({
  count: store.getState().count + 1,
  todos: [...store.getState().todos, newTodo],
  userPreferences: { ...store.getState().userPreferences, theme: 'dark' }
});
```

## State Management Patterns

```mermaid
graph LR
    subgraph Patterns["Common Patterns"]
        Single["Single Source"] --> Read["Read State"]
        Read --> Update["Update State"]
        Update --> Notify["Notify Changes"]
    end
    
    style Single fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Read fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Notify fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
```

### Example: Todo App State

```javascript
// Initial state
const initialState = {
  todos: [],
  filter: 'all',
  editing: null
};

const store = createStore(initialState);

// Add todo
function addTodo(text) {
  const currentState = store.getState();
  store.setState({
    ...currentState,
    todos: [...currentState.todos, { text, completed: false }]
  });
}

// Toggle todo
function toggleTodo(index) {
  const currentState = store.getState();
  const newTodos = [...currentState.todos];
  newTodos[index].completed = !newTodos[index].completed;
  store.setState({
    ...currentState,
    todos: newTodos
  });
}
```

## Best Practices

```mermaid
graph TD
    subgraph BestPractices["State Management Best Practices"]
        Single["Single Source"] --> Immutable["Immutable Updates"]
        Immutable --> Simple["Simple State Shape"]
        Simple --> Computed["Computed Values"]
    end
    
    style Single fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Immutable fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Simple fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Computed fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
```

1. **Single Source of Truth**
   ```javascript
   // Good
   const store = createStore({ /* single state object */ });

   // Avoid multiple stores
   const store1 = createStore({ /* ... */ });
   const store2 = createStore({ /* ... */ });
   ```

2. **Immutable Updates**
   ```javascript
   // Good
   store.setState({
     ...currentState,
     todos: [...currentState.todos, newTodo]
   });

   // Avoid direct mutations
   currentState.todos.push(newTodo); // Bad!
   ```

3. **Simple State Shape**
   ```javascript
   // Good
   const initialState = {
     todos: [],
     filter: 'all',
     loading: false
   };

   // Avoid deeply nested state
   const badState = {
     ui: {
       todos: {
         list: {
           items: []
         }
       }
     }
   };
   ```

## Advanced Usage

### State Selectors
```javascript
// Create derived data
function getCompletedTodos(state) {
  return state.todos.filter(todo => todo.completed);
}

// Use in component
const completedTodos = getCompletedTodos(store.getState());
```

### State Updates with Validation
```javascript
function updateTodoWithValidation(index, text) {
  const currentState = store.getState();
  if (!text.trim()) return;
  
  const newTodos = [...currentState.todos];
  newTodos[index].text = text;
  store.setState({
    ...currentState,
    todos: newTodos
  });
}
```

## Common Patterns

### Loading States
```javascript
// Initial state
const store = createStore({
  data: null,
  loading: false,
  error: null
});

// Async data fetching
async function fetchData() {
  store.setState({ ...store.getState(), loading: true });
  try {
    const data = await api.getData();
    store.setState({ data, loading: false, error: null });
  } catch (error) {
    store.setState({ data: null, loading: false, error });
  }
}
```

### Form State
```javascript
// Form state management
const formStore = createStore({
  values: {},
  errors: {},
  touched: {}
});

function updateField(name, value) {
  const currentState = formStore.getState();
  formStore.setState({
    ...currentState,
    values: {
      ...currentState.values,
      [name]: value
    }
  });
}
```

Need more help? Check our other documentation:
- [Getting Started Guide](getting-started.md)
- [Virtual DOM](virtual-dom.md)
- [Event System](events.md)
- [Router Guide](router.md)
