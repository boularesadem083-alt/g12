import { useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { addTodo } from '../store/todosSlice';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Plus } from 'lucide-react';

export function AddTask() {
  const [description, setDescription] = useState('');
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim()) {
      dispatch(addTodo(description.trim()));
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full">
      <Input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1"
      />
      <Button type="submit" size="icon">
        <Plus className="size-4" />
      </Button>
    </form>
  );
}

           