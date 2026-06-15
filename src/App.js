import { TodoSearch } from './TodoSearch';
import { TodoTitle } from './TodoTitle';
import { TodoList } from './TodoList';
import { TodoItems } from './TodoItems';
import { CreateTodoBottomo } from './CreateTodoBottom';
import './App.css';

function App() {
<div className='App'>
    <TodoTitle/>
  <TodoSearch/>

  <TodoList>
    <TodoItems/>  
    <TodoItems/>
    <TodoItems/>
  </TodoList>

  <CreateTodoBottomo/>
</div>
}

export default App;
