import React from 'react';
import { UserCheck, FileText, Send, CalendarCheck } from 'lucide-react';
import styles from './RegistrationWalkthrough.module.css';

const RegistrationWalkthrough: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "Check Your Eligibility",
      description: "Ensure you are a U.S. citizen, meet your state's residency requirements, and are 18 years old on or before Election Day.",
      icon: <UserCheck size={24} />
    },
    {
      id: 2,
      title: "Gather Necessary Documents",
      description: "You'll typically need a state-issued ID (like a driver's license) or the last four digits of your Social Security Number.",
      icon: <FileText size={24} />
    },
    {
      id: 3,
      title: "Submit Your Registration",
      description: "Register online through your state's election portal, by mail using the National Mail Voter Registration Form, or in person at local election offices.",
      icon: <Send size={24} />
    },
    {
      id: 4,
      title: "Verify Your Registration",
      description: "A few weeks after registering, verify your status online to ensure you're on the voter rolls before the deadline.",
      icon: <CalendarCheck size={24} />
    }
  ];

  return (
    <div className={`container ${styles.walkthroughContainer}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Voter Registration Walkthrough</h1>
        <p className={styles.subtitle}>Follow these simple steps to ensure you're ready for Election Day.</p>
      </div>

      <div className={styles.timeline}>
        {steps.map((step) => (
          <div key={step.id} className={styles.timelineItem}>
            <div className={styles.timelineIcon}>
              {step.icon}
            </div>
            <div className={`glass-panel ${styles.timelineContent}`}>
              <h3 className={styles.cardTitle}>Step {step.id}: {step.title}</h3>
              <p className={styles.cardText}>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegistrationWalkthrough;
