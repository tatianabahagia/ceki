import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { aiAnalysisService, type ThreatAnalysis } from './services/aiAnalysis';
import { freeTrialService } from './services/freeTrialService';
import { trialLimitService } from './services/trialLimitService';
import { urlScannerService } from './services/urlScanner';
import Header from './components/Header';
import Hero from './components/Hero';
import DetectionForm from './components/DetectionForm';
import Results from './components/Results';
import FreeTrialBanner from './components/FreeTrialBanner';
import TrialLimitModal from './components/TrialLimitModal';
import Footer from './components/Footer';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import FirebaseSetupGuide from './components/FirebaseSetupGuide';
import FeaturesSection from './components/FeaturesSection';
import Dashboard from './components/Dashboard';
import { useAuth } from './contexts/AuthContext';

export type { ThreatAnalysis as AnalysisResult };

const HomePage: React.FC<{
  result: ThreatAnalysis | null;
  isAnalyzing: boolean;
  error: string | null;
  usingFreeTrial: boolean;
  showFirebaseSetup: boolean;
  showTrialLimit: boolean;
  handleAnalysis: (content: string, type: 'text' | 'image' | 'url') => void;
  resetAnalysis: () => void;
  onCloseTrialLimit: () => void;
}> = ({ result, isAnalyzing, error, usingFreeTrial, showFirebaseSetup, showTrialLimit, handleAnalysis, resetAnalysis, onCloseTrialLimit }) => (
  <>
    <Hero />
    <FeaturesSection />
    <main className="max-w-4xl mx-auto px-4 py-12">
      <FreeTrialBanner />
      {showFirebaseSetup && <FirebaseSetupGuide />}
      {error && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800">
            <strong>Catatan:</strong> {error}
          </p>
        </div>
      )}
      <DetectionForm 
        onAnalysis={handleAnalysis} 
        isAnalyzing={isAnalyzing}
        onReset={resetAnalysis}
      />
      {(result || isAnalyzing) && (
        <Results 
          result={result} 
          isAnalyzing={isAnalyzing}
          onNewScan={resetAnalysis}
          showUpgrade={usingFreeTrial}
        />
      )}
    </main>
    <TrialLimitModal 
      isOpen={showTrialLimit}
      onClose={onCloseTrialLimit}
    />
  </>
);

function App() {
  const { isConfigured, currentUser } = useAuth();
  const [result, setResult] = useState<ThreatAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usingFreeTrial, setUsingFreeTrial] = useState(true);
  const [showTrialLimit, setShowTrialLimit] = useState(false);

  const handleAnalysis = async (content: string, type: 'text' | 'image' | 'url') => {
    // Check trial limit for non-registered users
    if (!currentUser) {
      const canUseTrial = trialLimitService.canUseTrial();
      if (!canUseTrial) {
        setShowTrialLimit(true);
        return;
      }
    }

    setIsAnalyzing(true);
    setError(null);
    
    try {
      let analysis: ThreatAnalysis;

      // Check if APIs are configured
      const hasGeminiAPI = !!import.meta.env.VITE_GEMINI_API_KEY;
      
      if (hasGeminiAPI && import.meta.env.VITE_GEMINI_API_KEY !== 'your_gemini_api_key_here') {
        // Use full AI-powered analysis
        setUsingFreeTrial(false);
        switch (type) {
          case 'text':
            analysis = await aiAnalysisService.analyzeText(content);
            break;
          case 'image':
            const file = content as any;
            analysis = await aiAnalysisService.analyzeImage(file);
            break;
          case 'url':
            const [aiResult, scanResult] = await Promise.all([
              aiAnalysisService.analyzeURL(content),
              urlScannerService.scanURL(content)
            ]);
            analysis = {
              ...aiResult,
              threats: [...aiResult.threats, ...scanResult.threats],
              details: `${aiResult.details} ${scanResult.details}`,
              status: !scanResult.isSafe ? 'berbahaya' : aiResult.status
            };
            break;
          default:
            throw new Error('Invalid analysis type');
        }
      } else {
        // Use free trial service
        setUsingFreeTrial(true);
        switch (type) {
          case 'text':
            analysis = await freeTrialService.analyzeText(content);
            break;
          case 'image':
            const file = content as any;
            analysis = await freeTrialService.analyzeImage(file);
            break;
          case 'url':
            analysis = await freeTrialService.analyzeURL(content);
            break;
          default:
            throw new Error('Invalid analysis type');
        }
      }
      
      setResult(analysis);
      
      // Increment trial count for non-registered users
      if (!currentUser) {
        trialLimitService.incrementTrialCount();
      }

      // Save to history if user is logged in
      if (currentUser) {
        saveToHistory(content, type, analysis);
      }
    } catch (err) {
      console.error('Analysis failed:', err);
      setError('AI analysis failed. Using advanced pattern recognition as fallback.');
      
      // Fallback to mock analysis
      const fallbackAnalysis = await freeTrialService.analyzeText(content.toString());
      setResult(fallbackAnalysis);
      setUsingFreeTrial(true);

      // Increment trial count even for fallback analysis
      if (!currentUser) {
        trialLimitService.incrementTrialCount();
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setResult(null);
    setIsAnalyzing(false);
    setError(null);
  };

  const handleCloseTrialLimit = () => {
    setShowTrialLimit(false);
  };
  // Save analysis to history
  const saveToHistory = (content: string, type: 'text' | 'image' | 'url', result: ThreatAnalysis) => {
    if (!currentUser) return;

    const analysisHistory = {
      id: Date.now().toString(),
      type,
      content: type === 'image' ? `Image: ${(content as any).name}` : content,
      result,
      timestamp: new Date(),
      userId: currentUser.uid
    };

    const existingHistory = localStorage.getItem(`analysis_history_${currentUser.uid}`);
    const history = existingHistory ? JSON.parse(existingHistory) : [];
    history.unshift(analysisHistory);
    
    // Keep only last 100 analyses
    if (history.length > 100) {
      history.splice(100);
    }
    
    localStorage.setItem(`analysis_history_${currentUser.uid}`, JSON.stringify(history));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage
                result={result}
                isAnalyzing={isAnalyzing}
                error={error}
                usingFreeTrial={usingFreeTrial}
                showFirebaseSetup={!isConfigured}
                showTrialLimit={showTrialLimit}
                handleAnalysis={handleAnalysis}
                resetAnalysis={resetAnalysis}
                onCloseTrialLimit={handleCloseTrialLimit}
              />
            } 
          />
          <Route path="/kontak" element={<ContactPage />} />
          <Route path="/tentang" element={<AboutPage />} />
         <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;