
import React from 'react';
import type { CareerPathItem, Language } from '../types';
import { translations } from '../constants/translations';
import { IconComponents } from './IconComponents';

interface CareerPathProps {
  careerPathways: CareerPathItem[];
  language: Language;
}

const CareerPath: React.FC<CareerPathProps> = ({ careerPathways, language }) => {
  const t = translations[language];
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-2xl font-bold text-blue-800 mb-4 flex items-center gap-3">
        <IconComponents.Career />
        {t.careerPathTitle}
      </h3>
      <ul className="space-y-4">
        {careerPathways.map((item, index) => (
          <li key={index} className="border-l-4 border-green-400 pl-4 py-2 bg-green-50 rounded-r-lg">
            <p className="font-bold text-slate-800">{item.path}</p>
            <p className="text-slate-600 mt-1">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CareerPath;
