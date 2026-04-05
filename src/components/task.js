import { useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { toggleTodo, editTodo, deleteTodo } from '../store/todosSlice';
import type { Todo } from '../store/todosSlice';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Pencil, Trash2, Check, X } from 'lucide-react';

interface TaskProps {
  todo: Todo;
}

export function Task({ todo }: TaskProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(todo.description);
  const dispatch = useAppDispatch();

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  const handleEdit = () => {
    if (editedDescription.trim() && editedDescription !== todo.description) {
      dispatch(editTodo({ id: todo.id, description: editedDescription.trim() }));
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedDescription(todo.description);
    setIsEditing(false);
  };

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id));
  };

  return (
    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      <Checkbox checked={todo.isDone} onCheckedChange={handleToggle} />
      
      {isEditing ? (
        <div className="flex items-center gap-2 flex-1">
          <Input
            type="text"
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="flex-1"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEdit();
              if (e.key === 'Escape') handleCancel();
            }}
          />
          <Button size="icon" variant="ghost" onClick={handleEdit} className="size-8">
            <Check className="size-4 text-green-600" />
          </Button>
          <Button size="icon" variant="ghost" onClick={handleCancel} className="size-8">
            <X className="size-4 text-red-600" />
          </Button>
        </div>
      ) : (
        <>
          <span
            className={`flex-1 ${
              todo.isDone ? 'line-through text-gray-400' : 'text-gray-700'
            }`}
          >
            {todo.description}
          </span>
          <div className="flex gap-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsEditing(true)}
              className="size-8"
            >
              <Pencil className="size-4 text-blue-600" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleDelete}
              className="size-8"
            >
              <Trash2 className="size-4 text-red-600" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}