
import React from 'react';
import type { Internship, Language } from '../types';
import { translations } from '../constants/translations';
import { IconComponents } from './IconComponents';

interface RecommendationCardProps {
  internship: Internship;
  language: Language;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ internship, language }) => {
  const t = translations[language];
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-blue-800">{internship.title}</h3>
        <div className="flex items-center gap-2 text-slate-600 mt-2">
            <IconComponents.Company />
            <p className="font-medium">{internship.company}</p>
        </div>
        <div className="flex items-center gap-2 text-slate-600 mt-1">
            <IconComponents.LocationPin />
            <p className="font-medium">{internship.location}</p>
        </div>
        <p className="text-slate-700 mt-4">{internship.description}</p>
      </div>
      <div className="mt-6 pt-4 border-t border-slate-200 bg-blue-50 rounded-lg p-3">
        <p className="font-semibold text-blue-700 text-sm">{t.matchReason}</p>
        <p className="text-slate-800 mt-1 text-sm">{internship.matchReason}</p>
      </div>
    </div>
  );
};

export default RecommendationCard;
