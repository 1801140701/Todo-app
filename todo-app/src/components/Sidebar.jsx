import React from 'react';
import styles from '../styles/Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.menuHeader}>
        <h2>Menu</h2>
      </div>

      <div className={styles.searchBox}>
        <input type="text" placeholder="Search" aria-label="Search tasks" />
      </div>

      <nav className={styles.nav}>
        <p className={styles.sectionLabel}>TASKS</p>
        <ul>
          <li><a href="#">Upcoming</a></li>
          <li className={styles.active}><a href="#">Today</a></li>
          <li><a href="#">Calendar</a></li>
          <li><a href="#">Sticky Wall</a></li>
        </ul>
      </nav>

      <div className={styles.bottom}>
        <a href="#">Settings</a>
        <a href="#">Sign out</a>
      </div>
    </aside>
  );
}
