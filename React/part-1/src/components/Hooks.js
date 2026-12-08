// this is going to be the data hook  where i am going to store the data

import { createContext, useContext, useState } from 'react'

const initialTodos= [
    {
        id:1,
        name: 'buy vegetable',
        status: 'Pending'
    },
    {
        id:2,   
        name: 'Bath without miss',
        status: 'Pending'
    },
    {
        id:3,
        name: 'Have lunch',
        status: 'complete'
    }
]

const TodoContext = createContext(null)

export function TodoProvider({ children }) {
    const [todoList,setTodoList] = useState(initialTodos)

    const value = {
        todoList,
        getAllCompleteTodos: ()=> todoList
            .filter(todo => todo.status.toLowerCase() === 'complete')
            .map(todo => todo.name),
        markTodoAsComplete: (id)=>{
            setTodoList(currentTodos => currentTodos.map(todo =>
                todo.id === id ? { ...todo, status: 'complete' } : todo
            ))
        }
    }

    return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
}

export function useTodo (){
    const context = useContext(TodoContext)
    if (context === null) {
        throw new Error('useTodo must be used within a TodoProvider')
    }
    return context
}