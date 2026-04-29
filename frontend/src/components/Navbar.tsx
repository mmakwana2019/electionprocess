import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../contexts/LanguageContext';
import { Vote, LogOut, LogIn, Languages } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
  const { user, signInWithGoogle, signOut, loading } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className={styles.navbar} role="navigation" aria-label="Main Navigation">
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logo} aria-label="CivicEdu Home">
          <Vote className={styles.logoIcon} size={32} aria-hidden="true" />
          <span className={styles.logoText}>Civic<span style={{ color: 'var(--accent-primary)' }}>Edu</span></span>
        </Link>
        
        <div className={styles.navLinks} role="menubar">
          <Link to="/" className={styles.navLink} role="menuitem">{t('nav_home')}</Link>
          <Link to="/map" className={styles.navLink} role="menuitem">{t('nav_map')}</Link>
          <Link to="/quiz" className={styles.navLink} role="menuitem">{t('nav_quiz')}</Link>
        </div>

        <div className={styles.navActions}>
          <div className={styles.langSwitcher}>
            <Languages size={18} className={styles.langIcon} aria-hidden="true" />
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value as any)}
              className={styles.langSelect}
              aria-label="Select Language"
            >
              <option value="en">English (EN)</option>
              <option value="es">Español (ES)</option>
            </select>
          </div>

          <div className={styles.authSection}>
            {!loading && (
              user ? (
                <div className={styles.userInfo} role="status">
                  <img 
                    src={user.photoURL || `https://ui-avatars.com/api/?name=${user.email}`} 
                    alt={`Profile of ${user.displayName || 'user'}`} 
                    className={styles.avatar} 
                  />
                  <span className={styles.userName}>{user.displayName || 'Citizen'}</span>
                  <button 
                    onClick={signOut} 
                    className={`btn-secondary ${styles.logoutBtn}`}
                    aria-label="Sign Out"
                  >
                    <LogOut size={16} aria-hidden="true" style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                    Sign Out
                  </button>
                </div>
              ) : (
                <button 
                  onClick={signInWithGoogle} 
                  className="btn-primary" 
                  aria-label="Sign in with Google"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <LogIn size={18} aria-hidden="true" />
                  Sign In
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
