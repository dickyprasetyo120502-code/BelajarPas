import { useState } from 'react';
import LandingPage from './components/LandingPage';
import Navbar from './components/Navbar';
import QuizPage from './components/QuizPage';
import ReadyPage from './components/ReadyPage';
import ResultPage from './components/ResultPage';
import UserFormPage from './components/UserFormPage';
import { QUIZ_QUESTIONS } from './data/quizData';
import { calculateLearningStyleResult } from './utils/scoring';

export default function App() {
  const [step, setStep] = useState('landing');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [userData, setUserData] = useState({ name: '', email: '' });
  const [result, setResult] = useState(null);

  const handleOpenReady = () => {
    setStep('ready');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = () => {
    setStep('quiz');
    setCurrentIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setStep('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = (questionId, style) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: style,
    }));
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setStep('form');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (data) => {
    setUserData(data);
    const calculated = calculateLearningStyleResult(answers);
    setResult(calculated);
    setStep('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setStep('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F6FC] font-sans text-zinc-900">
      <Navbar
        step={step}
        currentIndex={currentIndex}
        totalQuestions={QUIZ_QUESTIONS.length}
        onGoHome={handleGoHome}
        onStartQuiz={handleOpenReady}
      />
      <main>
        {step === 'landing' && <LandingPage onStartQuiz={handleOpenReady} />}
        {step === 'ready' && (
          <ReadyPage onStartNow={handleStartQuiz} onGoHome={handleGoHome} />
        )}
        {step === 'quiz' && (
          <QuizPage
            questions={QUIZ_QUESTIONS}
            currentIndex={currentIndex}
            answers={answers}
            onSelectAnswer={handleSelectAnswer}
            onBack={handleBack}
            onNext={handleNext}
          />
        )}
        {step === 'form' && (
          <UserFormPage
            initialData={userData}
            onSubmit={handleFormSubmit}
            onBackToQuiz={() => setStep('quiz')}
          />
        )}
        {step === 'result' && result && (
          <ResultPage
            user={userData}
            result={result}
            onRetake={handleRetake}
            onGoHome={handleGoHome}
          />
        )}
      </main>
    </div>
  );
}
