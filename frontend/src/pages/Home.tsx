import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, BookOpen, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Home.module.css';

const Home: React.FC = () => {
  const { t } = useLanguage();

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: any = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <motion.div 
          className={`container ${styles.heroContent}`}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className={styles.badge}>{t('hero_badge')}</motion.div>
          <motion.h1 variants={itemVariants} className={styles.title}>
            {t('hero_title')}
          </motion.h1>
          <motion.p variants={itemVariants} className={styles.subtitle}>
            {t('hero_subtitle')}
          </motion.p>
          <motion.div variants={itemVariants} className={styles.actionGroup}>
            <Link to="/map" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={20} />
              {t('hero_btn_map')}
            </Link>
            <Link to="/quiz" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={20} />
              {t('hero_btn_quiz')}
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <section className="container">
        <motion.div 
          className={styles.featuresGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className={`glass-panel ${styles.featureCard}`}>
            <div className={styles.featureIcon}>
              <MapPin size={32} />
            </div>
            <h3 className={styles.featureTitle}>{t('feat_map_title')}</h3>
            <p className={styles.featureText}>
              {t('feat_map_text')}
            </p>
          </motion.div>
          <motion.div variants={itemVariants} className={`glass-panel ${styles.featureCard}`}>
            <div className={styles.featureIcon}>
              <BookOpen size={32} />
            </div>
            <h3 className={styles.featureTitle}>{t('feat_walk_title')}</h3>
            <p className={styles.featureText}>
              {t('feat_walk_text')}
            </p>
          </motion.div>
          <motion.div variants={itemVariants} className={`glass-panel ${styles.featureCard}`}>
            <div className={styles.featureIcon}>
              <MessageSquare size={32} />
            </div>
            <h3 className={styles.featureTitle}>{t('feat_ai_title')}</h3>
            <p className={styles.featureText}>
              {t('feat_ai_text')}
            </p>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
};

export default Home;
