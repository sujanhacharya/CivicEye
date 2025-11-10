import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import IssueCard from '../components/IssueCard'; // We'll create this

// Mock data for "Latest Issues"
const mockIssues = [
  {
    id: 1,
    title: 'Severe Air Pollution',
    description: 'Hazardous air quality levels, especially during winter.',
    category: 'Environment / Public Health',
    status: 'Pending',
    location: 'North Indian Plains (especially Delhi-NCR)',
    imageUrl: '/air-pollution.jpg', // You'll need to add an image with this name to /public
  },
  {
    id: 2,
    title: 'Urban Traffic Congestion',
    description: 'Widespread gridlock wasting fuel and time.',
    category: 'Infrastructure / Roads',
    status: 'Pending',
    location: 'Major metro areas (e.g., Bengaluru, Mumbai, Delhi)',
    imageUrl: 'https://via.placeholder.com/400x300.png?text=Traffic+Jam', // Placeholder
  },
  {
    id: 3,
    title: 'River and Water Pollution',
    description: 'Contamination of major rivers from industrial and sewage waste.',
    category: 'Water / Sanitation',
    status: 'Pending',
    location: 'Major Rivers (e.g., Yamuna River in Delhi, Ganga River)',
    imageUrl: '/river-pollution.jpg', // This will now work
  },
];


const Home = () => {
  return (
    <div className={styles.homePage}>
      {/* 1. Hero Section */}
      <section className={styles.heroSection}>
        <div className="container">
          <h1 className={styles.heroTitle}>
            Raise your voice for a cleaner, safer city.
          </h1>
          <p className={styles.heroSubtitle}>
            See a problem? Report it in seconds. We'll track it for you.
          </p>
          <Link to="/report">
            <button className={styles.heroButton}>Report a Problem</button>
          </Link>
        </div>
      </section>

      {/* 2. Latest Issues Section */}
      <section className={styles.latestIssues}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Latest Reported Issues</h2>
          <div className={styles.issuesGrid}>
            {mockIssues.map(issue => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;