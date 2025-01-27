import { createElement, render, createRouter, createStore } from '/src/core/index.js';

const initialState = {
  todos: [],
  filter: 'all',  
  editing: null
};

const stater = createStore(initialState);
const createTodo = (text) => {
  const currentState = stater.getState(); 
  if (text === '') {
    return;
  }
  const newTodo = {
    text: text,
    filter: 'active',
    editing: null
  };
  currentState.todos.push(newTodo);
  stater.setState(currentState);  
  console.log(stater.getState());
};
const taskRemaining = () => {
  const currentState = stater.getState();
  const remaining = currentState.todos.filter(todo => todo.filter === 'active').length;
  return remaining;
};
const markDone = () => {
  const currentState = stater.getState();
  const allCompleted = currentState.todos.every(todo => todo.filter === 'completed');
  currentState.todos = currentState.todos.map(todo => ({
    ...todo,
    filter: allCompleted ? 'active' : 'completed',
  }));

  // Update state
  stater.setState(currentState);
};
const editTodo = (index) => {
  const currentState = stater.getState();
  stater.setState({ ...currentState, editing: index });
  setFilter(currentState.filter);
};
const updateTodo = (index, newText) => {
  const currentState = stater.getState();
  const todos = currentState.todos.map((todo, i) =>
    i === index ? { ...todo, text: newText } : todo
  );
  stater.setState({currentState, todos, editing: null });
  setFilter(currentState.filter);
};
const removeTodo = (index) => {
  const currentState = stater.getState();
  const todos = currentState.todos;
  todos.splice(index, 1);
  stater.setState({currentState, todos });
  setFilter(currentState.filter); 
  console.log('Todo removed:', index);
};
const clearCompleted = () => {
  const currentState = stater.getState();
  const todos = [];
  for (let i = 0; i < currentState.todos.length; i++) {
    if (currentState.todos[i].filter !== 'completed') {
      todos.push(currentState.todos[i]);
    }
  }
  stater.setState({ todos, filter: currentState.filter, editing: currentState.editing });
};
const changeState = (index) => {
  const currentState = stater.getState();
  const todos = currentState.todos;
  const filtered = currentState.filter === 'all'
    ? todos
    : todos.filter(todo => todo.filter === currentState.filter);
  const todoModify = filtered[index];
  const originalIndex = todos.indexOf(todoModify);
  todos[originalIndex].filter = todos[originalIndex].filter === 'active' ? 'completed' : 'active';
  stater.setState({
    todos: todos,
    filter: currentState.filter,
    editing: currentState.editing,
  });
  setFilter(currentState.filter);
};
const setFilter = (filter) => {
  const currentState = stater.getState(); 
  const newState = Object.assign({}, currentState, { filter });
  stater.setState(newState); 
};
stater.subscribe(() => { //this render the ui of to do 
  TodoApp();
});

function TodoApp() {
  const app = document.getElementById('root');
  app.innerHTML = '';  
  render(App(), app);  
}

// App component
function App() {

  return createElement(
    'div',
    { class: 'mainContainer bg-gray-100 min-h-screen flex flex-col items-center py-10' },
    createElement(
      'div',
      { class: 'todoContainer bg-white shadow-lg rounded-lg p-6 w-full max-w-md' },
      header(),
      todoList(), 
      footer() ,    
    )
  );
}

function header() {
  const currentState = stater.getState();
  const allCompleted = currentState.todos.length > 0 && currentState.todos.every(todo => todo.filter === 'completed');

  return createElement(
    'div',
    { class: 'header mb-6' },
    createElement(
      'div',
      { class: 'title text-4xl font-bold mb-6 items-center justify-center flex' },
      createElement(
        'h1',
        { class: 'flex items-center', id: 'header' },
        'Todo App',
        createElement('i', { class: 'ri-clipboard-line ml-2' })
      )
    ),
    createElement(
      'div',
      { class: 'flex items-center justify-center mb-4 w-full' },
      createElement('input', {
        type: 'checkbox',
        class: 'custom-checkbox ml-2 mr-2 h-5 w-5 flex-shrink-0',
        checked: allCompleted,
        onclick: markDone,
      }),
      createElement('input', {
        class: 'todoInput w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500 text-black',
        type: 'text',
        maxlength: '350',
        placeholder: 'What needs to be done?',
        onkeypress: (e) => {
          if (e.key === 'Enter') {
            createTodo(e.target.value);
            e.target.value = '';
          }
        },
      }),
      createElement(
        'button',
        {
          class: 'border-2 border-green-500 text-green-500 font-bold ml-2 py-1.5 px-3.5 rounded-lg text-xl hover:bg-green-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-green-500',
          onclick: () => {
            const input = document.querySelector('.todoInput');
            if (input.value.trim() !== '') {
              createTodo(input.value.trim());
              input.value = '';
            }
          },
        },
        '+'
      )
    )
  );
}


// Render todo list
function todoList() {
  const currentState = stater.getState();
  const { todos, filter } = currentState;
  const filteredTodos = filter === 'all' 
    ? todos 
    : todos.filter(todo => todo.filter === filter);
  const children = filteredTodos.map((todo, index) =>
    createElement('li',
      {key: index,class: 'todoItem text-gray-700 bg-gray-200 p-2 rounded-lg flex flex-colitems-center justify-between break-words overflow-wrap break-word whitespace-pre-wrap',},
      createElement('div',
        { class: 'flex  w-full' },
        createElement('input', {
          type: 'checkbox',
          class: 'custom-checkbox  mr-1 h-5 w-5 flex-shrink-0',
          checked: todo.filter === 'completed',
          onchange: () => changeState(index),
          }),
          currentState.editing === index
          ? createElement('input', {
              type: 'text',
              class: 'edit-input w-full border border-gray-300 rounded-lg p-2',
              value: todo.text,
              maxlength: '350',
              autofocus: true,
              onblur: (e) => updateTodo(index, e.target.value), 
              onkeydown: (e) => {
                if (e.key === 'Enter') {
                  updateTodo(index, e.target.value);
                } else if (e.key === 'Escape') {
                  stater.setState({ ...currentState, editing: null });
                }
              },
            })
          : createElement('span', { ondblclick: () => editTodo(index),  class: `todo-text ${todo.filter === 'completed' ? 'line-through text-gray-400' : ''}`
        }, todo.text),

        createElement('button',
          { class: 'text-green-500 hover:text-green-700' },
          createElement('i', {
            class: 'ri-pencil-line text-xl',onclick: () => editTodo(index),
          })
        ),
        createElement('button',
          { class: 'text-red-500 hover:text-red-700' },
          createElement('i', {
            class: 'ri-delete-bin-line text-xl', onclick: () => removeTodo(index),
          })
        ),
      )
    )
  );
  return createElement('ul', { class: 'todoList space-y-2' }, children);
}

// Footer component
function footer() {
  const currentState = stater.getState();
  const hasCompletedTasks = currentState.todos.some(todo => todo.filter === 'completed');
  const { filter } = currentState;
  const getButtonClass = (btnFilter) => {
    return filter === btnFilter
      ? 'bg-gray-200 text-gray-700  font-bold py-1 px-4 rounded-lg focus:outline-none  border-2  border-green-500 focus:ring-2 focus:ring-green-500 flex-1'
      : 'bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-1 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 flex-1';
  };
  return createElement(
    'div', { class: 'footer mt-6 w-full max-w-md' },
    createElement('div', { class: 'flex justify-between items-center w-full space-x-4' },
      createElement('button', {
        class: getButtonClass('all'),
        onclick: () => {
          console.log('All todos');
          router.navigate('#/');
        },
      }, 'All'),
      createElement('button', {
        class: getButtonClass('active'),
        onclick: () => {
          console.log('Active todos');
          router.navigate('#/active');
        },
      }, 'Active'),
      createElement('button', {
        class: getButtonClass('completed'),
        onclick: (e) => {
          console.log('Completed todos');
          router.navigate('#/completed');
          e.stopPropagation();
        },
      }, 'Completed')
    ),
    createElement('div', {
      class: 'border-t-2 border-gray-300 mt-4 mb-2',
      style: 'opacity: 0.6;'
    }),
      createElement('div', {  class: '  flex justify-between items-center' },
        createElement('div', {class: ' text-gray-700  ' },
          `${taskRemaining()} task${taskRemaining() !== 1 ? 's' : ''} remaining`
        ),
        hasCompletedTasks && createElement('button', {
         onclick: clearCompleted , class: 'bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 focus:outline-none focus:ring-2 focus:ring-red-500  rounded-lg  text-sm',
        }, 'Clear Completed')
      ),
  
  );
}

//all routes
const router = createRouter({
  '#/': () => setFilter('all'),
  '#/active': () => setFilter('active'),
  '#/completed': () => setFilter('completed')
});

TodoApp();