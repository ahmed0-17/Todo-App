import { useState, useEffect, useContext } from 'react'
import './App.css'
import { themeContext } from './context/themeContext'
import TodoForm from './components/todoForm'
import TodoList from './components/todoList'
import DarkTheme from './components/darkTheme'
import Background from './components/Background'
function App() {
  // let [todos, setTodos] = useState([])
  let { theme, setTheme } = useContext(themeContext)

  //  for loading todos from localStorage when the component mounts
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || []
  })


  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    )
  }, [todos])



  // create a new todo

  let addTodo = (e) => {
    e.preventDefault()

    let text = e.target.todo.value


    if (text) {

      const todoObj = {
        id: Date.now(),
        text: text,
        completed: false,
        duedate: e.target.due_date.value,
        duetime: e.target.due_time.value
      }

      setTodos(prev => [...prev, todoObj])

      e.target = null
    }
  }

  // delete a todo

  let deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  // mark a todo as complete/incomplete

  let completeTodo = (id) => {
    setTodos(prev => prev.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }


  // edit a todo
  let editTodo = (id, newText, newDueDate, newDueTime) => {
    setTodos(prev => prev.map((todo) => todo.id === id ? { ...todo, text: newText, duedate: newDueDate, duetime: newDueTime } : todo))
  }


  const [filter, setFilter] = useState("all")

  const filteredTodos = todos.filter(todo => {
    if (filter === "completed") return todo.completed
    if (filter === "pending") return !todo.completed
    return true
  })



  // time
  const formatTime = (time) => {
    if (!time) return ""

    const [hours, minutes] = time.split(":")

    const date = new Date()
    date.setHours(hours)
    date.setMinutes(minutes)

    return date.toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }







return (
   <>
  <Background />
  <div
    className={`${
      theme === "dark"
        ? "min-h-screen p-4 sm:p-6 lg:p-10"
        : "min-h-screen  p-4 sm:p-6 lg:p-10"
    }`}
  >
    {/* Header */}
    <div
      className={`${
        theme === "dark" ? "text-white" : "text-black"
      } flex flex-col sm:flex-row items-center justify-center relative gap-4 max-w-5xl mx-auto`}
    >
      <h1 className="  text-3xl sm:text-4xl md:text-5xl font-bold text-center">
        <span className="text-blue-700 font-extrabold">T</span>odo App
      </h1>
      <div className="absolute  right-0 ">
        <DarkTheme />
      </div>
    </div>

    {/* Todo Card */}
    <div
      className={`${
        theme === "dark"
          ? "bg-white/20 backdrop-blur-md text-white"
          : "bg-white/70 backdrop-blur-md text-black"
      } mt-8 max-w-3xl mx-auto rounded-xl shadow-lg p-5 sm:p-8`}
    >
      <TodoForm
        addTodo={addTodo}
        filter={filter}
        setFilter={setFilter}
      />

      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        completeTodo={completeTodo}
        editTodo={editTodo}
        formatTime={formatTime}
      />
    </div>
  </div>
   </>
)
}

export default App
