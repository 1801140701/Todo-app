import { ChevronRight } from 'lucide-react';
import styles from '../styles/TodoList.module.css';

export default function TodoList({ tasks, onAddClick, onToggle, onSelect }) {
  return (
    <div className={styles.listWrapper}>
      <button className={styles.addRow} onClick={onAddClick}>
        + Add a new task
      </button>

      {tasks.length === 0 ? (
        <div className={styles.empty}>No tasks yet</div>
      ) : (
        <ul className={styles.list}>
          {tasks.map((task) => (
            <li key={task.id} className={styles.item}>
              <div className={styles.left}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={(e) => onToggle(task.id, e.target.checked)}
                />
                <span className={task.done ? styles.done : ''}>{task.title}</span>
              </div>
              <button
                className={styles.arrow}
                onClick={() => onSelect(task)}
                aria-label="Edit task"
              >
                <ChevronRight size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
