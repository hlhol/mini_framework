import { createElement, render } from './dom.js';
import { createStore } from './state.js';

const initialState = {
  todos: [],
  filter: 'all',  
  editing: null
};

const store = createStore(initialState);

// Actions
async function addTodo(text) {
  const state = store.getState();
  if (text.trim()) {
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      inProgress: false
    };

    store.setState({
      ...state,
      todos: [...state.todos, newTodo]
    });
  }
}

async function toggleTodo(id) {
  const state = store.getState();
  const updatedTodos = state.todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed, inProgress: false } : todo
  );

  store.setState({
    ...state,
    todos: updatedTodos
  });
}

async function removeTodo(id) {
  const state = store.getState();
  store.setState({
    ...state,
    todos: state.todos.filter(todo => todo.id !== id)
  });
}

async function updateTodo(id, text) {
  const state = store.getState();
  const updatedTodos = state.todos.map(todo =>
    todo.id === id ? { ...todo, text: text.trim() } : todo
  );

  store.setState({
    ...state,
    editing: null,
    todos: updatedTodos
  });
}

// Set the current filter
function setFilter(filter) {
  const state = store.getState();
  store.setState({ ...state, filter });
}

// Apply filter to todos
function getFilteredTodos(todos, filter) {
  switch (filter) {
    case 'completed':
      return todos.filter(todo => todo.completed);
    case 'pending':
      return todos.filter(todo => !todo.completed);
    default:
      return todos;
  }
}

function startEditing(id) {
  const state = store.getState();
  store.setState({ ...state, editing: id });
}

function renderStats(todos, currentFilter) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const pending = total - completed;

  const statCard = (type, count, icon, label) => 
    createElement('div', {
      class: `stat-card ${type} ${currentFilter === type ? 'active' : ''}`,
      onclick: () => {
        setFilter(type);
      }
    },
      createElement('i', { class: `${icon} icon` }),
      createElement('div', { class: 'stat-info' },
        createElement('h3', {}, count),
        createElement('p', {}, label)
      )
    );

  return createElement('div', { class: 'stats-container' },
    statCard('all', total, 'ri-list-check', 'Total Tasks'),
    statCard('completed', completed, 'ri-checkbox-circle-line', 'Completed'),
    statCard('pending', pending, 'ri-time-line', 'Pending')
  );
}

function renderApp() {
  const state = store.getState();
  const filteredTodos = getFilteredTodos(state.todos, state.filter);

  const app = createElement('section', { class: 'todoapp' },
    renderStats(state.todos, state.filter),

    createElement('div', { class: 'main-content' },
      createElement('div', { class: 'todo-input-container' },
        createElement('input', {
          class: 'new-todo',
          placeholder: '+ Add a new task',
          onkeypress: (e) => {
            if (e.key === 'Enter') {
              addTodo(e.target.value);
              e.target.value = '';
            }
          }
        })
      ),
      createElement('div', { class: 'todo-list-container' },
        createElement('h2', {},
          createElement('i', {
            class: state.filter === 'completed' ? 'ri-checkbox-circle-line' :
                   state.filter === 'pending' ? 'ri-time-line' :
                   'ri-list-check'
          }),
          state.filter === 'completed' ? 'Completed Tasks' :
          state.filter === 'pending' ? 'Pending Tasks' :
          'All Tasks'
        ),
        createElement('ul', { class: 'todo-list' },
          ...filteredTodos.map(todo => renderTodoItem(todo, state))
        )
      )
    )
  );

  const root = document.getElementById('root');
  root.innerHTML = '';
  render(app, root);
}

function renderTodoItem(todo, state) {
  const getStatusIcon = (todo) => {
    if (todo.completed) {
      return createElement('span', { class: 'todo-status status-completed' },
        createElement('i', { class: 'ri-checkbox-circle-fill' })
      );
    } else if (todo.inProgress) {
      return createElement('span', { class: 'todo-status status-in-progress' },
        createElement('i', { class: 'ri-time-fill' })
      );
    } else {
      return createElement('span', { class: 'todo-status status-pending' },
        createElement('i', { class: 'ri-radio-button-line' })
      );
    }
  };

  return createElement('li', {
    class: `${todo.completed ? 'completed' : ''} ${state.editing === todo.id ? 'editing' : ''}`
  },
    createElement('div', { class: 'view' },
      getStatusIcon(todo),
      createElement('div', { class: 'todo-content' },
        createElement('input', {
          class: 'toggle',
          type: 'checkbox',
          checked: todo.completed,
          onclick: () => toggleTodo(todo.id)
        }),
        createElement('label', {
          ondblclick: () => startEditing(todo.id)
        }, todo.text)
      ),
      createElement('button', {
        class: 'destroy',
        onclick: () => removeTodo(todo.id)
      }, createElement('i', { class: 'ri-delete-bin-line' }))
    ),
    state.editing === todo.id && createElement('input', {
      class: 'edit',
      value: todo.text,
      onblur: (e) => updateTodo(todo.id, e.target.value),
      onkeydown: (e) => {
        if (e.key === 'Enter') {
          updateTodo(todo.id, e.target.value);
        } else if (e.key === 'Escape') {
          store.setState({ ...state, editing: null });
        }
      }
    })
  );
}



// Subscribe to state changes
store.subscribe(renderApp);

// Initial render
renderApp();
