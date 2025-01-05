import { createElement, render } from './dom.js';

function renderApp() {
  const app = createElement(
    'section',
    { class: 'todoapp' },
    createElement('div', { class: 'header' },
      createElement('h1', {}, 'Todo App')
    ),
    createElement('div', { class: 'main-content' },
      createElement('input', {
        class: 'new-todo',
        placeholder: '+ Add a new task',
        onkeypress: (e) => {
          if (e.key === 'Enter') {
            console.log('New Todo:', e.target.value);
            e.target.value = '';
          }
        },
      }),
      createElement('ul', { class: 'todo-list' },
        createElement('li', {}, 'Example Task 1'),
        createElement('li', {}, 'Example Task 2')
      )
    )
  );

  const root = document.getElementById('root');
  root.innerHTML = '';
  render(app, root);
}

renderApp();
