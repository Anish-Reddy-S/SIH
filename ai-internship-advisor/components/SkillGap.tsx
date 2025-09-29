
import React from 'react';
import type { SkillGapItem, Language } from '../types';
import { translations } from '../constants/translations';
import { IconComponents } from './IconComponents';

interface SkillGapProps {
  skillGap: SkillGapItem[];
  language: Language;
}

const SkillGap: React.FC<SkillGapProps> = ({ skillGap, language }) => {
  const t = translations[language];
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-2xl font-bold text-blue-800 mb-4 flex items-center gap-3">
        <IconComponents.SkillUp />
        {t.skillGapTitle}
      </h3>
      <ul className="space-y-4">
        {skillGap.map((item, index) => (
          <li key={index} className="border-l-4 border-amber-400 pl-4 py-2 bg-amber-50 rounded-r-lg">
            <p className="font-bold text-slate-800">{item.skill}</p>
            <p className="text-slate-600 flex items-start gap-2 mt-1">
              <span className="text-green-600 mt-1"><IconComponents.Lightbulb /></span>
              <span>{item.quickFix}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillGap;
