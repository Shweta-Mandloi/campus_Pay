import { Check, Plus, X } from 'lucide-react';
import { useState } from 'react';

interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

const priorityColors = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#10b981',
};

export function TaskWidget() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Review pull requests', completed: false, priority: 'high' },
    { id: 2, title: 'Update documentation', completed: true, priority: 'medium' },
    { id: 3, title: 'Prepare presentation slides', completed: false, priority: 'high' },
    { id: 4, title: 'Test new feature branch', completed: false, priority: 'medium' },
    { id: 5, title: 'Weekly team sync notes', completed: true, priority: 'low' },
    { id: 6, title: 'Refactor authentication module', completed: false, priority: 'low' },
  ]);
  const [newTask, setNewTask] = useState('');
  const [showInput, setShowInput] = useState(false);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: Date.now(),
        title: newTask,
        completed: false,
        priority: 'medium',
      }]);
      setNewTask('');
      setShowInput(false);
    }
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const incompleteTasks = tasks.filter(t => !t.completed).length;
  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <div className="bg-card border border-border rounded-lg p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg mb-1">Tasks</h2>
          <div className="flex gap-3 text-xs text-muted-foreground">
            <span className="font-mono">{incompleteTasks} active</span>
            <span className="font-mono">{completedTasks} completed</span>
          </div>
        </div>
        <button
          onClick={() => setShowInput(!showInput)}
          className="p-2 hover:bg-accent rounded transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {showInput && (
        <div className="mb-4 flex gap-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder="Add new task..."
            className="flex-1 bg-input border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            autoFocus
          />
          <button
            onClick={addTask}
            className="px-3 py-2 bg-primary text-primary-foreground rounded text-sm hover:opacity-90 transition-opacity"
          >
            Add
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="group flex items-start gap-3 p-2.5 rounded hover:bg-accent/50 transition-colors"
          >
            <button
              onClick={() => toggleTask(task.id)}
              className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                task.completed
                  ? 'bg-primary border-primary'
                  : 'border-border hover:border-primary'
              }`}
            >
              {task.completed && <Check className="w-3 h-3 text-primary-foreground" strokeWidth={3} />}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                {task.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: priorityColors[task.priority] }}
                />
                <span className="text-xs text-muted-foreground capitalize font-mono">
                  {task.priority}
                </span>
              </div>
            </div>
            <button
              onClick={() => deleteTask(task.id)}
              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/10 rounded transition-all"
            >
              <X className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
