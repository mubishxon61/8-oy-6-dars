import { useTodo } from "@/context/TodoContext";
import TodoItem from "./TodoItem";

const TodoList = () => {
    const {todos} = useTodo();
    if (!todos.length){
        return <p className="text-center text-gray-400">Todo yo'q</p>
    }
    return (
        <div className="space-y-2 mt-4">
            {todos.map(todo => (
                <TodoItem key={todo.id} todo={todo}/>
            ))}
        </div>
    )
    }

export default TodoList
