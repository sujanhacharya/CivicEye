import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import IssueCard from '../components/IssueCard'; // We'll create this

// --- UPDATED MOCK DATA ---
// This list now reflects the real-world Indian problems you provided.
const mockIssues = [
  {
    id: 1,
    title: 'Severe Air Pollution',
    description: 'Hazardous air quality levels, especially during winter.',
    category: 'Environment / Public Health',
    status: 'Pending',
    location: 'North Indian Plains (especially Delhi-NCR)',
    imageUrl: 'https://via.placeholder.com/400x300.png?text=Air+Pollution',
  },
  {
    id: 2,
    title: 'Urban Traffic Congestion',
    description: 'Widespread gridlock wasting fuel and time.',
    category: 'Infrastructure / Roads',
    status: 'Pending',
    location: 'Major metro areas (e.g., Bengaluru, Mumbai, Delhi)',
    imageUrl: 'https://via.placeholder.com/400x300.png?text=Traffic+Congestion',
  },
  {
    id: 3,
    title: 'River and Water Pollution',
    description: 'Contamination of major rivers from industrial and sewage waste.',
    category: 'Water / Sanitation',
    status: 'Pending',
    location: 'Major Rivers (e.g., Yamuna River in Delhi, Ganga River)',
    imageUrl: 'https://via.placeholder.com/400x300.png?text=Water+Pollution',
  },
  // You can add the other two issues here if you like
  // {
  //   id: 4,
  //   title: 'Urban Waste Management',
  //   description: 'Massive overflowing landfills and insufficient waste processing.',
  //   category: 'Sanitation / Urban Planning',
  //   status: 'Pending',
  //   location: 'Near large cities (e.g., Delhi, Mumbai)',
  //   imageUrl: 'https://via.placeholder.com/400x300.png?text=Waste+Management',
  // },
  // {
  //   id: 5,
  //   title: 'Rural Healthcare Access',
  //   description: 'Significant gap in the availability of doctors and quality hospitals.',
  //   category: 'Healthcare / Social Infrastructure',
  //   status: 'Pending',
  //   location: 'Rural and remote areas',
  //   imageUrl: 'https://via.placeholder.com/400x300.png?text=Rural+Healthcare',
  // }
];
// --- END OF UPDATED DATA ---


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