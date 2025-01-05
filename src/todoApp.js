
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
    todo.id === id ? {
      ...todo,
      completed: !todo.completed,
      inProgress: false
    } : todo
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

function renderApp() {
  const state = store.getState();

  const app = createElement('section', { class: 'todoapp' },
    createElement('div', { class: 'header' },
      createElement('h1', {}, 'Todo App')
    ),
    createElement('div', { class: 'main-content' },
      createElement('input', {
        class: 'new-todo',
        placeholder: '+ Add a new task',
        onkeypress: (e) => {
          if (e.key === 'Enter') {
            addTodo(e.target.value);
            e.target.value = '';
          }
        },
      }),
      createElement('ul', { class: 'todo-list' },
        ...state.todos.map(todo => renderTodoItem(todo, state))
      )
    )
  );

  const root = document.getElementById('root');
  root.innerHTML = '';
  render(app, root);
}

function renderTodoItem(todo, state) {
  return createElement('li', {
    class: `${todo.completed ? 'completed' : ''} ${state.editing === todo.id ? 'editing' : ''}`
  },
    createElement('div', { class: 'view' },
      createElement('input', {
        class: 'toggle',
        type: 'checkbox',
        checked: todo.completed,
        onclick: () => toggleTodo(todo.id)
      }),
      createElement('label', {
        ondblclick: () => startEditing(todo.id)
      }, todo.text),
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
