
import React, { useState } from 'react';
import Header from './components/Header';
import ProfileForm from './components/ProfileForm';
import { translations } from './constants/translations';
import type { Language, UserProfile, RecommendationResponse } from './types';
import { getInternshipRecommendations } from './services/geminiService';
import LoadingSpinner from './components/LoadingSpinner';
import RecommendationCard from './components/RecommendationCard';
import SkillGap from './components/SkillGap';
import CareerPath from './components/CareerPath';
import LoginPage from './components/LoginPage';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [language, setLanguage] = useState<Language>('en');
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    // Reset app state on logout
    setRecommendations(null);
    setError(null);
    setIsLoading(false);
  };

  const handleProfileSubmit = async (profile: UserProfile) => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);
    try {
      const result = await getInternshipRecommendations(profile, language);
      setRecommendations(result);
    } catch (err) {
      setError(translations[language].apiError);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setRecommendations(null);
    setError(null);
    setIsLoading(false);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen font-sans text-slate-800">
      <Header language={language} setLanguage={setLanguage} handleLogout={handleLogout} />
      <main className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto">
        {!recommendations && !isLoading && !error && (
          <ProfileForm onSubmit={handleProfileSubmit} language={language} />
        )}
        
        {isLoading && (
          <div className="text-center py-16">
            <LoadingSpinner />
            <p className="mt-4 text-lg text-slate-600 animate-pulse">{translations[language].loadingMessage}</p>
          </div>
        )}

        {error && (
          <div className="text-center py-16 bg-red-50 border border-red-200 rounded-lg p-6">
            <p className="text-red-600 font-semibold">{error}</p>
            <button
              onClick={resetForm}
              className="mt-4 bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {translations[language].tryAgain}
            </button>
          </div>
        )}

        {recommendations && (
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-blue-800 mb-6 pb-2 border-b-2 border-blue-200">{translations[language].recommendationsTitle}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendations.internships.map((internship, index) => (
                  <RecommendationCard key={index} internship={internship} language={language} />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <SkillGap skillGap={recommendations.skillGap} language={language} />
                <CareerPath careerPathways={recommendations.careerPathways} language={language} />
            </div>

            <div className="text-center mt-12">
              <button
                onClick={resetForm}
                className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors text-lg"
              >
                {translations[language].startOver}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
