import React, { useState, useRef, useEffect } from 'react';
import { IconComponents } from './IconComponents';

interface SingleSelectDropdownProps {
  options: string[];
  selectedValue: string;
  onChange: (selected: string) => void;
  placeholder: string;
}

const SingleSelectDropdown: React.FC<SingleSelectDropdownProps> = ({
  options,
  selectedValue,
  onChange,
  placeholder,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition flex justify-between items-center cursor-pointer min-h-[50px]"
      >
        {selectedValue ? (
          <span className="text-slate-800">{selectedValue}</span>
        ) : (
          <span className="text-slate-400">{placeholder}</span>
        )}
        <IconComponents.ChevronDown />
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-2 bg-white border border-slate-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          <ul>
            {options.map((option) => (
              <li
                key={option}
                onClick={() => handleSelect(option)}
                className={`px-4 py-3 hover:bg-slate-100 cursor-pointer ${selectedValue === option ? 'bg-blue-50 font-semibold text-blue-700' : ''}`}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SingleSelectDropdown;