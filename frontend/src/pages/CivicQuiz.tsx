import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './CivicQuiz.css';

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "When is Election Day for federal offices in the United States?",
    options: [
      "The first Monday in November",
      "The Tuesday next after the first Monday in November",
      "November 4th every year",
      "The first Tuesday in November"
    ],
    correctAnswer: 1,
    explanation: "Federal law establishes Election Day as the Tuesday next after the first Monday in the month of November."
  },
  {
    id: 2,
    question: "What is the primary purpose of a primary election?",
    options: [
      "To elect the President",
      "To vote on local ballot measures",
      "To select a political party's candidate for the general election",
      "To register new voters"
    ],
    correctAnswer: 2,
    explanation: "Primary elections are held by political parties to select their nominees for the general election."
  },
  {
    id: 3,
    question: "Can you vote if you are in line when the polls close?",
    options: [
      "No, you must leave immediately",
      "Yes, as long as you stay in line",
      "Only if you have a mail-in ballot",
      "Only in presidential elections"
    ],
    correctAnswer: 1,
    explanation: "Under U.S. voting rights laws, if you are in line at the polling place before the official closing time, you have the right to cast your ballot."
  }
];

const CivicQuiz: React.FC = () => {
  const { currentUser } = useAuth();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleAnswerClick = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    
    if (index === QUIZ_QUESTIONS[currentQuestion].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setShowResult(false);
    
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      completeQuiz();
    }
  };

  const completeQuiz = async () => {
    setQuizCompleted(true);
    if (currentUser) {
      setIsSaving(true);
      try {
        await addDoc(collection(db, "quiz_results"), {
          userId: currentUser.uid,
          score: score + (selectedAnswer === QUIZ_QUESTIONS[currentQuestion].correctAnswer ? 1 : 0),
          totalQuestions: QUIZ_QUESTIONS.length,
          timestamp: serverTimestamp()
        });
      } catch (error) {
        console.error("Error saving quiz results:", error);
      } finally {
        setIsSaving(false);
      }
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    return (
      <div className="quiz-page container animate-fade-in">
        <div className="quiz-result-container glass-panel text-center">
          <h2>Quiz Completed!</h2>
          <div className="score-circle">
            <span>{score}</span> / {QUIZ_QUESTIONS.length}
          </div>
          <p className="score-message">
            {score === QUIZ_QUESTIONS.length 
              ? "Perfect! You're a civic expert." 
              : "Great job! Keep learning about your civic duties."}
          </p>
          {!currentUser && (
            <p className="text-warning">Sign in to save your progress and earn badges!</p>
          )}
          {isSaving && <p>Saving results...</p>}
          <button onClick={restartQuiz} className="btn-primary mt-4">Retake Quiz</button>
        </div>
      </div>
    );
  }

  const question = QUIZ_QUESTIONS[currentQuestion];

  return (
    <div className="quiz-page container animate-fade-in">
      <div className="quiz-header">
        <h1>Civic Knowledge Quiz</h1>
        <div className="progress-bar-container">
          <div 
            className="progress-bar" 
            style={{ width: `${((currentQuestion) / QUIZ_QUESTIONS.length) * 100}%` }}
          ></div>
        </div>
        <p>Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}</p>
      </div>

      <div className="quiz-question-card glass-panel">
        <h2 className="question-text">{question.question}</h2>
        
        <div className="options-grid">
          {question.options.map((option, index) => {
            let className = "quiz-option";
            if (showResult) {
              if (index === question.correctAnswer) className += " correct";
              else if (index === selectedAnswer) className += " incorrect";
              else className += " disabled";
            } else if (index === selectedAnswer) {
              className += " selected";
            }

            return (
              <button
                key={index}
                className={className}
                onClick={() => handleAnswerClick(index)}
                disabled={showResult}
                aria-pressed={selectedAnswer === index}
              >
                {option}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="explanation-box animate-fade-in">
            <h3>{selectedAnswer === question.correctAnswer ? "Correct!" : "Incorrect"}</h3>
            <p>{question.explanation}</p>
            <button onClick={handleNextQuestion} className="btn-primary next-btn">
              {currentQuestion < QUIZ_QUESTIONS.length - 1 ? "Next Question" : "Finish Quiz"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CivicQuiz;
