import { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import Sidebar from './components/Sidebar';
import TodoList from './components/TodoList';
import TaskEditor from './components/TaskEditor';
import styles from './styles/App.module.css';

const STORAGE_KEY = 'todo.items.v1';

function App() {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEY, []);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  const addTask = ({ title, description }) => {
    const now = new Date().toISOString();
    const newTask = {
      id: `${Date.now()}`,
      title,
      description: description || '',
      done: false,
      createdAt: now,
      updatedAt: now,
    };
    setTasks((t) => [newTask, ...t]);
    setIsAdding(false);
  };

  const updateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (selectedTask?.id === id) setSelectedTask(null);
  };

  return (
    <div className={styles.app}>
      <main className={styles.layout}>
        <Sidebar />

        <section className={styles.center}>
          <h1 className={styles.heading}>Today</h1>
          <TodoList
            tasks={tasks}
            onAddClick={() => {
              setSelectedTask(null);
              setIsAdding(true);
            }}
            onToggle={(id, checked) => updateTask(id, { done: checked })}
            onSelect={(task) => {
              setSelectedTask(task);
              setIsAdding(false);
            }}
          />
        </section>

        <TaskEditor
          key={selectedTask?.id || (isAdding ? 'add' : 'empty')}
          task={selectedTask}
          isAdding={isAdding}
          onAdd={addTask}
          onSave={(id, data) => updateTask(id, data)}
          onDelete={deleteTask}
        />
      </main>
    </div>
  );
}

export default App;
