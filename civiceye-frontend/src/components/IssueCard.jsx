import React from 'react';
import styles from './IssueCard.module.css';

const IssueCard = ({ issue }) => {
  
  // Helper function to get status-specific class
  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return styles.statusPending;
      case 'in progress':
        return styles.statusInProgress;
      case 'resolved':
        return styles.statusResolved;
      default:
        return '';
    }
  };

  return (
    // We use the global .card class from index.css
    <div className={`card ${styles.issueCard}`}>
      <img src={issue.imageUrl} alt={issue.title} className={styles.cardImage} />
      <div className={styles.cardContent}>
        <span className={styles.cardCategory}>{issue.category}</span>
        <h3 className={styles.cardTitle}>{issue.title}</h3>
        <p className={styles.cardLocation}>{issue.location}</p>
        
        <div className={styles.cardFooter}>
          <span className={`${styles.cardStatus} ${getStatusClass(issue.status)}`}>
            {issue.status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default IssueCard;