import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { TodoProvider } from "./context/TodoContext"

const App = ()=> {
  return(
    <TodoProvider>
      <div className="max-w-md mx-auto mt-10 space-y-4">
        <h1 className="text-2xl  font-bold text-center">
          Todo
        </h1>
        <TodoForm/>
        <TodoList/>
      </div>
    </TodoProvider>
  )
}
export default App;