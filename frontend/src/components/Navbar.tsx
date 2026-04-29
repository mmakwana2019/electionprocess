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
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logo}>
          <Vote className={styles.logoIcon} size={32} />
          <span>Civic<span style={{ color: 'var(--accent-primary)' }}>Edu</span></span>
        </Link>
        
        <div className={styles.navLinks}>
          <Link to="/" className={styles.navLink}>{t('nav_home')}</Link>
          <Link to="/map" className={styles.navLink}>{t('nav_map')}</Link>
          <Link to="/quiz" className={styles.navLink}>{t('nav_quiz')}</Link>
        </div>

        <div className={styles.navActions}>
          <div className={styles.langSwitcher}>
            <Languages size={18} className={styles.langIcon} />
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value as any)}
              className={styles.langSelect}
            >
              <option value="en">EN</option>
              <option value="es">ES</option>
            </select>
          </div>

          <div className={styles.authSection}>
            {!loading && (
              user ? (
                <div className={styles.userInfo}>
                  <img 
                    src={user.photoURL || `https://ui-avatars.com/api/?name=${user.email}`} 
                    alt="Profile" 
                    className={styles.avatar} 
                  />
                  <span className={styles.userName}>{user.displayName || 'Citizen'}</span>
                  <button onClick={signOut} className={`btn-secondary ${styles.logoutBtn}`}>
                    <LogOut size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                    Sign Out
                  </button>
                </div>
              ) : (
                <button onClick={signInWithGoogle} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <LogIn size={18} />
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
