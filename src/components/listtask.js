import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setFilter } from '../store/todosSlice';
import { Task } from './Task';
import { Button } from './ui/button';

export function ListTask() {
  const { todos, filter } = useAppSelector((state) => state.todos);
  const dispatch = useAppDispatch();

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'done') return todo.isDone;
    if (filter === 'not-done') return !todo.isDone;
    return true;
  });

  return (
    <div className="w-full space-y-4">
      <div className="flex gap-2 justify-center">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => dispatch(setFilter('all'))}
          size="sm"
        >
          All ({todos.length})
        </Button>
        <Button
          variant={filter === 'not-done' ? 'default' : 'outline'}
          onClick={() => dispatch(setFilter('not-done'))}
          size="sm"
        >
          Active ({todos.filter((t) => !t.isDone).length})
        </Button>
        <Button
          variant={filter === 'done' ? 'default' : 'outline'}
          onClick={() => dispatch(setFilter('done'))}
          size="sm"
        >
          Completed ({todos.filter((t) => t.isDone).length})
        </Button>
      </div>

      <div className="space-y-2">
        {filteredTodos.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            {filter === 'all' && 'No tasks yet. Add one to get started!'}
            {filter === 'done' && 'No completed tasks yet.'}
            {filter === 'not-done' && 'No active tasks. Great job!'}
          </div>
        ) : (
          filteredTodos.map((todo) => <Task key={todo.id} todo={todo} />)
        )}
      </div>
    </div>
  );
}