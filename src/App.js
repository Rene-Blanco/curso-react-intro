import React from 'react';
import { TodoSearch } from './TodoSearch';
import { TodoTitle } from './TodoTitle';
import { TodoList } from './TodoList';
import { TodoItems } from './TodoItems';
import { CreateTodoBottomo } from './CreateTodoBottom';


const  defaultTodos = [
  {text:"Cortar Cebolla", completed:true},
  {text:"Estudiar", completed:false},
  {text:"Comer", completed:false},
  {text:"Dormir", completed:true}
]

function App() {
  return(
    <>
      <TodoTitle Totales={9} Completados={4}/>
      <TodoSearch/>

      <TodoList>
        {defaultTodos.map(Todo => (
          <TodoItems key={Todo.text} text={Todo.text} completed={Todo.completed}/>
        ))}
      </TodoList>

      <CreateTodoBottomo/>
    </>
  );
}

export default App;
