# Router Guide

Learn how to handle client-side navigation in your application using our framework's router.

## Router Architecture

```mermaid
graph TD
    subgraph RouterSystem["Router System"]
        URL["URL Change"] --> Route["Route Matching"]
        Route --> Handler["Route Handler"]
        Handler --> Update["Update View"]
        
        Nav["navigate()"] --> URL
        Back["Browser Back"] --> URL
        Forward["Browser Forward"] --> URL
    end
    
    style URL fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Route fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Handler fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Nav fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
    style Back fill:#00BCD4,stroke:#fff,stroke-width:2px,color:#fff
    style Forward fill:#FFC107,stroke:#fff,stroke-width:2px,color:#fff
```

## Basic Usage

### Traditional Navigation
```html
<!-- Traditional way using links -->
<a href="/home">Home</a>
<a href="/about">About</a>

<script>
// Traditional way using JavaScript
window.location.href = '/about';
</script>
```

### Our Framework's Way
```javascript
// Define routes
const router = createRouter({
  '#/': () => showHome(),
  '#/about': () => showAbout(),
  '#/contacts': () => showContacts()
});

// Navigate programmatically
router.navigate('#/about');

// Create navigation links
createElement('button', {
  onclick: () => router.navigate('#/about')
}, 'Go to About');
```

## How Routing Works

```mermaid
graph LR
    subgraph RoutingFlow["Routing Process"]
        Init["Initialize Router"] --> Listen["Listen for Changes"]
        Listen --> Match["Match Route"]
        Match --> Execute["Execute Handler"]
        Execute --> Update["Update View"]
    end
    
    style Init fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Listen fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Match fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style Execute fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
    style Update fill:#9C27B0,stroke:#fff,stroke-width:2px,color:#fff
```

## Real-World Example (Todo App)

```javascript
// Define routes with state management
const router = createRouter({
  '#/': () => setFilter('all'),
  '#/active': () => setFilter('active'),
  '#/completed': () => setFilter('completed')
});

// Create navigation UI
function NavigationBar() {
  return createElement('nav', { class: 'nav-bar' },
    createElement('button', {
      onclick: () => router.navigate('#/'),
      class: 'nav-button'
    }, 'All'),
    createElement('button', {
      onclick: () => router.navigate('#/active'),
      class: 'nav-button'
    }, 'Active'),
    createElement('button', {
      onclick: () => router.navigate('#/completed'),
      class: 'nav-button'
    }, 'Completed')
  );
}
```

## Best Practices

```mermaid
graph TD
    subgraph Practices["Routing Best Practices"]
        Simple["Simple Routes"] --> Clean["Clean URLs"]
        Clean --> Error["Error Handling"]
        Error --> State["State Management"]
    end
    
    style Simple fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Clean fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Error fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
```

### 1. Organizing Routes
```javascript
// Good: Clear route organization
const routes = {
  '#/': homeHandler,
  '#/about': aboutHandler,
  '#/contact': contactHandler
};

// Bad: Messy inline handlers
const routes = {
  '#/': () => { /* complex inline code */ },
  '#/about': () => { /* more inline code */ }
};
```

### 2. Error Handling
```javascript
const router = createRouter({
  '#/': () => showHome(),
  '#/about': () => showAbout(),
  '#/*': () => show404() // Catch-all route
});
```

### 3. State Integration
```javascript
const router = createRouter({
  '#/': () => {
    const state = store.getState();
    state.currentPage = 'home';
    store.setState(state);
    showHome();
  }
});
```

## Common Patterns

### 1. Protected Routes
```javascript
function createProtectedRouter(routes) {
  return createRouter(
    Object.entries(routes).reduce((acc, [path, handler]) => ({
      ...acc,
      [path]: () => {
        if (isAuthenticated()) {
          handler();
        } else {
          router.navigate('#/login');
        }
      }
    }), {})
  );
}

// Usage
const router = createProtectedRouter({
  '#/profile': () => showProfile(),
  '#/settings': () => showSettings()
});
```

### 2. Route Parameters
```javascript
function parseRoute(path) {
  const [route, params] = path.split('?');
  if (!params) return { route, params: {} };
  
  const paramsPairs = params.split('&');
  const paramsObject = paramsPairs.reduce((acc, pair) => {
    const [key, value] = pair.split('=');
    return { ...acc, [key]: value };
  }, {});
  
  return { route, params: paramsObject };
}

// Usage in router
const router = createRouter({
  '#/user': () => {
    const { params } = parseRoute(window.location.hash);
    showUser(params.id);
  }
});

// Navigate with params
router.navigate('#/user?id=123');
```

### 3. Navigation Guards
```javascript
function beforeRoute(to, from, next) {
  if (needsAuth(to) && !isAuthenticated()) {
    next('#/login');
  } else {
    next();
  }
}

// Enhanced router creation
function createRouterWithGuards(routes) {
  const router = createRouter(routes);
  const originalNavigate = router.navigate;
  
  router.navigate = (to) => {
    const from = window.location.hash;
    beforeRoute(to, from, (path) => {
      originalNavigate(path || to);
    });
  };
  
  return router;
}
```

## Debugging Tips

```mermaid
graph TD
    subgraph Debug["Debugging Routes"]
        Check["Check Route Definition"] --> Match["Verify Route Matching"]
        Match --> Handler["Test Handler"]
        Handler --> State["Check State Changes"]
    end
    
    style Check fill:#4CAF50,stroke:#fff,stroke-width:2px,color:#fff
    style Match fill:#2196F3,stroke:#fff,stroke-width:2px,color:#fff
    style Handler fill:#FF9800,stroke:#fff,stroke-width:2px,color:#fff
    style State fill:#E91E63,stroke:#fff,stroke-width:2px,color:#fff
```

1. Log route changes:
```javascript
const router = createRouter({
  '#/': () => {
    console.log('Route: Home');
    showHome();
  }
});
```

2. Debug route parameters:
```javascript
function debugRoute(path) {
  console.log({
    fullPath: path,
    parsed: parseRoute(path)
  });
}

// Use in navigation
router.navigate('#/user?id=123');
debugRoute(window.location.hash);
```

Need more help? Check related docs:
- [Getting Started](getting-started.md)
- [State Management](state-management.md)
- [Event System](events.md)
