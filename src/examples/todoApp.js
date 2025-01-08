import { createElement, render, createRouter, createStore } from '../index.js';

const initialState = {
  todos: [],
  filter: 'all',  
  editing: null
};

const stater = createStore(initialState);

const createTodo = (text) => {
  const currentState = stater.getState(); 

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
  const remaining = stater.getState().todos.length; 
  return remaining;
};


// need to edit it to make the editTodo function work
const editTodo = () => {
  console.log('Edit todo');
};


// need to edit it to make the removeTodo function work
const removeTodo = () => {
  console.log('Remove todo');
};

//need to edit it to make the clearCompleted function work
const clearCompleted = () => {
  console.log('Clear completed');
};

// need to edit it to make the changeState function work it's for the checkbox to change from active to complete 
const changeState = () => {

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
    createElement('h1', { class: 'title text-3xl font-bold mb-6' }, 'Todo App'),
    createElement(
      'div',
      { class: 'todoContainer bg-white shadow-lg rounded-lg p-6 w-full max-w-md' },
      createElement('input', {
        class: 'todoInput w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black',
        type: 'text',
        placeholder: 'What needs to be done?',
        onkeypress: (e) => {
          if (e.key === 'Enter') {
            createTodo(e.target.value); 
          }
        }
      }),
      todoList(), 
      footer()     
    )
  );
}

// Render todo list
function todoList() {
  const currentState = stater.getState();
  const todos = currentState.todos;
  const children = todos.map(todo => createElement(
    'li',
    { key: todo.id, class: 'todoItem text-gray-700 bg-gray-200 p-2 rounded-lg hover:bg-gray-300 flex items-center justify-between' },
    createElement('div', { class: 'flex items-center' },
      createElement('input', { type: 'checkbox', class: 'mr-2' }),
      todo.text
    ),
    createElement('div', { class: 'flex items-center space-x-3' },
      createElement('button', { class: 'text-red-500 hover:text-red-700' },
        createElement('i', { class: 'ri-delete-bin-line text-xl', onclick: removeTodo })
      ),
      createElement('button', { class: 'text-red-500 hover:text-red-700' },
        createElement('i', { class: 'ri-pencil-line text-xl', onclick: editTodo })
      )
    )
  ));

  return createElement('ul', { class: 'todoList space-y-2' }, ...children);
}

// Footer component
function footer() {
  return createElement(
    'div', { class: 'footer mt-6 w-full max-w-md' },
    createElement('div', { class: 'flex justify-between items-center w-full space-x-4' },
      createElement('button', {
        class: 'bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-6 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1',
        onclick: () => {
          console.log('All todos');
          router.navigate('#/');
        },
      }, 'All'),
      createElement('button', {
        class: 'bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-6 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1',
        onclick: () => {
          console.log('Active todos');
          router.navigate('#/active');
        },
      }, 'Active'),
      createElement('button', {
        class: 'bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-6 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1',
        onclick: (e) => {
          console.log('Completed todos');
          router.navigate('#/completed');
          e.stopPropagation();
        },
      }, 'Completed')
    ),
    createElement('div', { class: 'mt-6 w-full flex justify-between items-center space-x-4' },
      createElement('div', { class: 'w-full sm:w-1/2' },
        createElement('button', {
         onclick: clearCompleted , class: 'bg-red-500 hover:bg-red-700 text-white font-bold py-3 px-8 focus:outline-none focus:ring-2 focus:ring-red-500 w-full rounded-lg transition-all duration-300 text-sm',
        }, 'Clear Completed')
      ),
      createElement('div', { class: 'w-full sm:w-1/2 text-center text-gray-700 font-medium py-3 px-8 bg-gray-200 rounded-lg shadow-md text-sm' },
        `${taskRemaining()} task${taskRemaining() !== 1 ? 's' : ''} remaining`
      )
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
