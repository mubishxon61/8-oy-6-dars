import type { Todo } from "@/types/todo";
import { createContext, useContext, useState, type ReactNode } from "react";

interface TodoContextType {
    todos: Todo[];
    addTodo: (title: string)=> void;
    deleteTodo: (id: string)=> void;
    toggleTodo: (id: string)=> void;
    updateTodo: (id: string, title: string)=> void;
}

const TodoContext = createContext<TodoContextType | null>(null);
export const TodoProvider = ({children} : {children: ReactNode})=>{
    const [todos, setTodos] = useState<Todo[]>([]);
    const  addTodo = (title: string)=>{
        setTodos(prev => [...prev,{id: crypto.randomUUID(), title, completed: false}])
    }
    const deleteTodo = (id: string)=>{
        setTodos(prev => prev.filter(todo => todo.id !== id))
    }
    const toggleTodo = (id: string)=>{
        setTodos(prev => 
            prev.map(todo =>
                todo.id === id ?
                {...todo, complated: !todo.completed}
                : todo
            )
        )
    }
    const updateTodo = (id: string, title: string)=>{
        setTodos(prev =>
            prev.map(todo =>
                todo.id === id ?
                {...todo, title} : todo
            )
        )
    }
    return(
        <TodoContext.Provider value={{todos, addTodo, deleteTodo, toggleTodo, updateTodo}}>
            {children}
        </TodoContext.Provider>
    )

}

export const useTodo = ()=>{
    const context = useContext(TodoContext);
    if (!context){
        throw new Error("useTodo faqat TodoProvider ichida ishlatilishi kerak")
    }
    return context
}