import { useTodo } from './Hooks';

export const ListAllComponent = ()=>{
    const { getAllCompleteTodos } = useTodo();
    const completedTodos = getAllCompleteTodos();

    return <div>
        {completedTodos.length ? completedTodos.join(', ') : 'No completed todo found'}
    </div>
}