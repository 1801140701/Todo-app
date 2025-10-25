import  { useState, useEffect } from 'react';
import styles from '../styles/TaskEditor.module.css';

export default function TaskEditor({ task, isAdding, onAdd, onSave, onDelete }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [task, isAdding]);


  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({ title, description });
    setTitle('');
    setDescription('');
  };

  const handleSave = () => {
    if (!title.trim()) return;
    onSave(task.id, { title, description });
  };

  return (
    <aside className={styles.panel}>
      {isAdding ? <h2>Add task</h2> : <h2>Task</h2>}

      <label>Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        maxLength={120}
      />

      <label>Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)"
        maxLength={1000}
        rows={4}
      />

      <div className={styles.footer}>
        {isAdding ? (
          <button className={styles.addBtn} onClick={handleAdd}>
            Add
          </button>
        ) : (
          <>
            <button className={styles.deleteBtn} onClick={() => onDelete(task.id)}>
              Delete
            </button>
            <button className={styles.saveBtn} onClick={handleSave}>
              Save Changes
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
