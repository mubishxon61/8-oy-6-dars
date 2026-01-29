import { useTodo } from "@/context/TodoContext"
import { useState } from "react"
import { Input } from "./ui/input"
import { Button } from "./ui/button"

const TodoForm = ()=>{
    const [title, setTitle]=useState("")
    const {addTodo} = useTodo()

    const handleSubmit = ()=>{
        if (!title.trim()) return 
        addTodo(title)
        setTitle("")
    }
    return (
        <div className="flex gap-2">
            <Input placeholder="New todo..."
            value={title}
            onChange={e => setTitle(e.target.value)}
            />
            <Button onClick={handleSubmit}>Add</Button>
        </div>
    )
}
export default TodoForm