import React, { useState } from 'react';
import { CheckCircle, XCircle, Award, ArrowRight, RotateCcw, ListChecks } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Quiz.module.css';

const MOCK_QUESTIONS = [
  {
    id: 1,
    question: "What is the primary purpose of a primary election?",
    options: [
      "To elect the President",
      "To select a political party's candidate for the general election",
      "To vote on local community laws",
      "To register new voters"
    ],
    correctAnswer: 1,
    explanation: "Primary elections are held by political parties to select their nominees for the upcoming general election."
  },
  {
    id: 2,
    question: "Can you vote if you are not registered?",
    options: [
      "Yes, you can register at the polling place on election day in all states.",
      "No, you must be registered to vote, though some states allow same-day registration.",
      "Yes, as long as you have a driver's license.",
      "No, registration must be done a year in advance."
    ],
    correctAnswer: 1,
    explanation: "You must be registered to vote. Deadlines vary by state; while some offer same-day registration, many require you to register weeks in advance."
  },
  {
    id: 3,
    question: "What is an absentee ballot?",
    options: [
      "A ballot cast by someone who is absent from their home state or unable to go to the polling place.",
      "A ballot that does not count towards the final result.",
      "A ballot cast for a candidate who is not on the official list.",
      "A ballot used only in local elections."
    ],
    correctAnswer: 0,
    explanation: "Absentee voting allows you to vote by mail if you cannot make it to the polls on Election Day."
  },
  {
    id: 4,
    question: "How often are elections for the U.S. House of Representatives held?",
    options: [
      "Every 2 years",
      "Every 4 years",
      "Every 6 years",
      "Every year"
    ],
    correctAnswer: 0,
    explanation: "Members of the House of Representatives are elected every two years to ensure they remain responsive to their constituents."
  }
];

const Quiz: React.FC = () => {
  const { t } = useLanguage();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const handleSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    
    const isCorrect = index === MOCK_QUESTIONS[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setUserAnswers(prev => [...prev, index]);
  };

  const handleNext = () => {
    if (currentQuestion < MOCK_QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setIsFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setUserAnswers([]);
    setScore(0);
    setIsFinished(false);
    setShowReview(false);
  };

  if (isFinished && !showReview) {
    return (
      <div className={`container ${styles.quizContainer}`}>
        <motion.div 
          className={`glass-panel ${styles.quizCard} ${styles.completionState}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Award size={64} color="var(--accent-primary)" style={{ margin: '0 auto' }} />
          <h2 style={{ marginTop: '1.5rem' }}>{t('quiz_completed')}</h2>
          <div className={styles.scoreLabel}>{t('quiz_score')}</div>
          <div className={styles.scoreValue}>{score} / {MOCK_QUESTIONS.length}</div>
          
          <div className={styles.completionActions}>
            <button className="btn-primary" onClick={() => setShowReview(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ListChecks size={18} />
              Review Answers
            </button>
            <button className="btn-secondary" onClick={restartQuiz} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <RotateCcw size={18} />
              {t('quiz_retake')}
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (showReview) {
    return (
      <div className={`container ${styles.quizContainer}`}>
        <div className={styles.header}>
          <h1 className={styles.title}>Review Your Answers</h1>
          <p className={styles.subtitle}>See how you did on each question.</p>
        </div>
        <div className={styles.reviewList}>
          {MOCK_QUESTIONS.map((q, idx) => (
            <div key={q.id} className={`glass-panel ${styles.reviewCard}`}>
              <div className={styles.reviewQuestion}>
                <span className={styles.questionNum}>{idx + 1}.</span> {q.question}
              </div>
              <div className={styles.reviewOptions}>
                {q.options.map((opt, optIdx) => {
                  const isCorrect = optIdx === q.correctAnswer;
                  const isSelected = optIdx === userAnswers[idx];
                  let statusClass = '';
                  if (isSelected) statusClass = isCorrect ? styles.revCorrect : styles.revIncorrect;
                  else if (isCorrect) statusClass = styles.revShouldHave;

                  return (
                    <div key={optIdx} className={`${styles.reviewOption} ${statusClass}`}>
                      {opt}
                      {isSelected && (isCorrect ? <CheckCircle size={16} /> : <XCircle size={16} />)}
                    </div>
                  );
                })}
              </div>
              <div className={styles.reviewExplanation}>
                <strong>Explanation:</strong> {q.explanation}
              </div>
            </div>
          ))}
          <button className="btn-primary" onClick={restartQuiz} style={{ marginTop: '2rem', marginInline: 'auto' }}>
            Back to Quiz
          </button>
        </div>
      </div>
    );
  }

  const q = MOCK_QUESTIONS[currentQuestion];
  const progress = ((currentQuestion) / MOCK_QUESTIONS.length) * 100;

  return (
    <div className={`container ${styles.quizContainer}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>{t('quiz_title')}</h1>
        <p className={styles.subtitle}>{t('quiz_subtitle')}</p>
      </div>

      <div className={`glass-panel ${styles.quizCard}`}>
        <div className={styles.progressContainer}>
          <div className={styles.progressBar} style={{ width: `${progress}%` }}></div>
        </div>

        <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>
          Question {currentQuestion + 1} of {MOCK_QUESTIONS.length}
        </h3>
        
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentQuestion}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.questionText}>{q.question}</div>

            <div className={styles.optionsGrid}>
              {q.options.map((opt, idx) => {
                let btnClass = styles.optionBtn;
                if (selectedAnswer !== null) {
                  if (idx === q.correctAnswer) btnClass += ` ${styles.correct}`;
                  else if (idx === selectedAnswer) btnClass += ` ${styles.incorrect}`;
                }

                return (
                  <button 
                    key={idx} 
                    className={btnClass}
                    onClick={() => handleSelect(idx)}
                    disabled={selectedAnswer !== null}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {selectedAnswer !== null && (
          <motion.div 
            className={styles.feedbackSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className={styles.feedbackTitle} style={{ color: selectedAnswer === q.correctAnswer ? 'var(--accent-success)' : 'var(--accent-danger)' }}>
              {selectedAnswer === q.correctAnswer ? (
                <><CheckCircle size={20} /> Correct!</>
              ) : (
                <><XCircle size={20} /> Incorrect</>
              )}
            </div>
            <p className={styles.feedbackText}>{q.explanation}</p>
            <button className="btn-primary" onClick={handleNext} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto' }}>
              {currentQuestion < MOCK_QUESTIONS.length - 1 ? 'Next Question' : 'Finish Quiz'}
              <ArrowRight size={16} />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
