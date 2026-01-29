import { useTodo } from "@/context/TodoContext";
import type { Todo } from "@/types/todo";
import { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";


interface Props {
    todo: Todo;
}

const TodoItem = ({todo}: Props) => {
    const {deleteTodo, toggleTodo, updateTodo} = useTodo()
    const [isEdit, setIsEdit] = useState(false)
    const [title, setTitle] = useState(todo.title)


    return (
        <Card className="p-3 flex itemds-center justify-between">
            {isEdit ? (
                <Input
                value={title}
                onChange={e => setTitle(e.target.value)}
                onBlur={()=>{
                    updateTodo(todo.id, title)
                    setIsEdit(false)
                }}
                />
            ) : (
                <span onClick={()=> toggleTodo(todo.id)}
                className={`cursor-pointer ${todo.completed ? "line-through text-gray-400": ""}`}>
                    {todo.title}
                </span>
            )}
            <div className="flex gap-2">
                <Button
                size="sm"
                variant="outline"
                onClick={()=> setIsEdit(true)}>
                    Edit
                </Button>
                <Button
                size="sm"
                variant="destructive"
                onClick={()=> deleteTodo(todo.id)}>
                    Delete
                </Button>
            </div>
        </Card>
    )
}
export default TodoItem;