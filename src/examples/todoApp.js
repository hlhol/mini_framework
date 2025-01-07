import { createElement, render } from '../dom.js';

let todos = [
  { id: 1, text: 'Learn Js' },
  { id: 2, text: 'Build a Todo App' },
  { id: 3, text: 'Work on dom.js' },
];

function TodoApp() {
  const app = document.getElementById('root');
  app.innerHTML = '';
  render(App(), app);
}

function App() {
  return createElement(
    'div',
    { class: 'mainContainer bg-gray-100 min-h-screen flex flex-col items-center py-10' },
    createElement('h1',
    { class: 'title text-3xl font-bold mb-6' },
     'Todo App'),
    createElement(
      'div',
      { class: 'todoContainer bg-white shadow-lg rounded-lg p-6 w-full max-w-md' },
      createElement('input', {
        class: 'todoInput w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black',
        type: 'text',
        placeholder: 'What needs to be done?',
        onkeypress: (e) => {
          if (e.key === 'Enter') {
            // todos.push({ id: todos.length + 1, text: e.target.value });
            TodoApp();
          }
        }
      }),
      todoList(),                                                               
      footer() 
    )                                                                                                                                                                                                                                                      );
}

function todoList() {
  return createElement(
    'ul',
    { class: 'todoList  space-y-2' },
    ...todos.map((todo) =>
      createElement(
        'li',
        { key: todo.id, class: 'todoItem text-gray-700 bg-gray-200 p-2 rounded-lg hover:bg-gray-300 flex items-center justify-between' },     
        createElement('div', { class: 'flex items-center' },
          createElement('input', {
            type: 'checkbox',
            class: 'mr-2',
          }),
          todo.text
        ),     
        createElement('div', { class: 'flex items-center space-x-3' },
          createElement('button', {
            class: 'text-red-500 hover:text-red-700',
          }, createElement('i', {
            class: 'ri-delete-bin-line text-xl', 
          })),
          createElement('button', {
            class: 'text-red-500 hover:text-red-700',
          }, createElement('i', {
            class: 'ri-pencil-line text-xl', 
          }))
        )
      )
    )
  );
}


function footer() {
  return createElement(
    'div', { class: 'footer mt-6 w-full max-w-md' },

    createElement('div', { class: 'flex justify-between items-center w-full space-x-4' },
      createElement('button', {
        class: 'bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-6 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1',
        onclick: () => {
          // should navigate to all todos
          console.log('All todos');
        },
      }, 'All'),
      createElement('button', {
        class: 'bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-6 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1',
        onclick: () => {
          // should navigate to active todos
          console.log('Active todos');
        },
      }, 'Active'),
      createElement('button', {
        class: 'bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-6 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1',
        onclick: (e) => {
          // should navigate to completed todos
          console.log('Completed todos');
          e.stopPropagation(); // Prevent bubbling, if any

        },
      }, 'Completed')
    ),

    createElement('div', { class: 'mt-6 w-full flex justify-between items-center space-x-4' },
      createElement('div', { class: 'w-full sm:w-1/2' },
        createElement('button', {
          class: 'bg-red-500 hover:bg-red-700 text-white font-bold py-3 px-8 focus:outline-none focus:ring-2 focus:ring-red-500 w-full rounded-lg transition-all duration-300 text-sm',
        }, 'Clear Completed')
      ),
      
      createElement('div', { class: 'w-full sm:w-1/2 text-center text-gray-700 font-medium py-3 px-8 bg-gray-200 rounded-lg shadow-md text-sm' },
        '1 task remaining'
      )
    ),    
 
  );
}



TodoApp();


    // function TodoList() {
    //   const children = [];
    
    //   for (let i = 0; i < todos.length; i++) {
    //     const todo = todos[i];
    //     const listItem = createElement(
    //       'li',
    //       { key: todo.id, class: 'todoItem' },
    //       todo.text
    //     );
    //     children.push(listItem);
    //   }
    
    //   return createElement('ul', { class: 'todoList' }, children);
    // }
    