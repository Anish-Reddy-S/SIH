import React, { useState } from 'react';
import type { Language, UserProfile } from '../types';
import { translations } from '../constants/translations';
import { IconComponents } from './IconComponents';
import MultiSelectDropdown from './MultiSelectDropdown';
import SingleSelectDropdown from './SingleSelectDropdown';
import AutocompleteLocationInput from './AutocompleteLocationInput';
import { indianCities } from '../constants/locationData';
import { educationOptions, allSkillOptions, popularSkillOptions, allInterestOptions, popularInterestOptions } from '../constants/optionsData';


interface ProfileFormProps {
  onSubmit: (profile: UserProfile) => void;
  language: Language;
}

const ProfileForm: React.FC<ProfileFormProps> = ({ onSubmit, language }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserProfile>({
    education: '',
    skills: [],
    interests: [],
    location: '',
  });

  const t = translations[language];
  
  const handleLocationChange = (newLocation: string) => {
    setFormData(prev => ({ ...prev, location: newLocation }));
  };

  const handleWfhChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
        setFormData(prev => ({ ...prev, location: 'Work from Home' }));
    } else {
        setFormData(prev => ({ ...prev, location: '' }));
    }
  };

  const handleEducationChange = (newEducation: string) => {
    setFormData(prev => ({ ...prev, education: newEducation }));
  };

  const handleSkillsChange = (newSkills: string[]) => {
    setFormData(prev => ({ ...prev, skills: newSkills }));
  };

  const handleInterestsChange = (newInterests: string[]) => {
    setFormData(prev => ({ ...prev, interests: newInterests }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };
  
  const isNextDisabled = () => {
      switch(step) {
          case 1: return !formData.education;
          case 2: return formData.skills.length === 0;
          case 3: return formData.interests.length === 0;
          case 4: return !formData.location;
          default: return true;
      }
  };

  const steps = [
    { id: 1, name: t.step1, icon: <IconComponents.Education /> },
    { id: 2, name: t.step2, icon: <IconComponents.Skills /> },
    { id: 3, name: t.step3, icon: <IconComponents.Interests /> },
    { id: 4, name: t.step4, icon: <IconComponents.Location /> },
  ];

  const isWfh = formData.location === 'Work from Home';

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-800">{t.formTitle}</h2>
      <p className="text-center text-slate-500 mt-2 mb-8">{t.formSubtitle}</p>
      
      <div className="mb-8 flex justify-between items-center">
        {steps.map((s, index) => (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-colors ${step >= s.id ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                {s.icon}
              </div>
              <p className={`mt-2 text-xs sm:text-sm font-semibold ${step >= s.id ? 'text-blue-600' : 'text-slate-500'}`}>{s.name}</p>
            </div>
            {index < steps.length - 1 && <div className={`flex-1 h-1 mx-2 ${step > s.id ? 'bg-blue-600' : 'bg-slate-200'}`}></div>}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <label className="block text-lg font-semibold text-slate-700">{t.educationLabel}</label>
            <SingleSelectDropdown
                options={educationOptions}
                selectedValue={formData.education}
                onChange={handleEducationChange}
                placeholder={t.educationPlaceholder}
            />
          </div>
        )}
        
        {step === 2 && (
            <div className="space-y-4 animate-fade-in">
                <label className="block text-lg font-semibold text-slate-700">{t.skillsLabel}</label>
                <MultiSelectDropdown 
                    options={allSkillOptions}
                    popularOptions={popularSkillOptions}
                    selectedOptions={formData.skills}
                    onChange={handleSkillsChange}
                    placeholder={t.selectSkillsPlaceholder}
                    searchPlaceholder="Search for skills..."
                />
            </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <label className="block text-lg font-semibold text-slate-700">{t.interestsLabel}</label>
            <MultiSelectDropdown 
                options={allInterestOptions}
                popularOptions={popularInterestOptions}
                selectedOptions={formData.interests}
                onChange={handleInterestsChange}
                placeholder={t.selectInterestsPlaceholder}
                searchPlaceholder="Search for interests..."
            />
          </div>
        )}
        
        {step === 4 && (
          <div className="space-y-4 animate-fade-in">
            <label className="block text-lg font-semibold text-slate-700">{t.locationLabel}</label>
             <AutocompleteLocationInput
                value={isWfh ? '' : formData.location}
                onChange={handleLocationChange}
                placeholder={t.locationPlaceholder}
                disabled={isWfh}
                suggestions={indianCities}
            />
            <div className="flex items-center mt-4">
                <input
                    id="wfh-checkbox"
                    type="checkbox"
                    checked={isWfh}
                    onChange={handleWfhChange}
                    className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="wfh-checkbox" className="ml-3 text-base text-slate-700">
                    {t.workFromHomeLabel}
                </label>
            </div>
          </div>
        )}

        <div className="mt-10 flex justify-between items-center">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 transition-colors"
            >
              {t.back}
            </button>
          ) : <div></div>}
          
          {step < 4 ? (
            <button
              type="button"
              onClick={nextStep}
              disabled={isNextDisabled()}
              className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              {t.next}
            </button>
          ) : (
             <button
              type="submit"
              disabled={isNextDisabled()}
              className="px-6 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {t.getRecommendations} <IconComponents.Rocket />
            </button>
          )}
        </div>
      </form>
      <style>{`
        .animate-fade-in {
            animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default ProfileForm;