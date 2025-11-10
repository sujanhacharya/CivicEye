import React from 'react';
import styles from './AdminPanel.module.css';

const AdminPanel = () => {
  return (
    <div className="container">
      <h1 className={styles.title}>Admin Panel</h1>
      <p>This page is restricted to administrators.</p>
      
      <div className={styles.panelContent}>
        <h2>All Submitted Reports</h2>
        <p>(Filters for Category, Status, etc. would go here)</p>
        <p>(A table or list of all user reports would go here)</p>
        <p>(A map view component, like MapView.jsx, would be rendered here)</p>
      </div>
    </div>
  );
};

export default AdminPanel;