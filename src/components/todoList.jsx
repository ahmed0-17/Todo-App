import TodoItem from './todoItem'


function TodoList({ todos, completeTodo, deleteTodo, editTodo, formatTime }) {

 return (

      <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              completeTodo={completeTodo}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
              formatTime={formatTime}
            />
          ))}
        </ul>

 )}


 export default TodoList