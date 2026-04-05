import { Provider } from 'react-redux';
import { store } from './store/store';
import { AddTask } from './components/AddTask';
import { ListTask } from './components/ListTask';
import { CheckSquare } from 'lucide-react';

function TodoApp() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <CheckSquare className="size-8 text-indigo-600" />
            <h1 className="text-3xl text-indigo-900">Todo Application</h1>
          </div>
          
          <div className="mb-6">
            <AddTask />
          </div>

          <ListTask />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <TodoApp />
    </Provider>
  );
}
