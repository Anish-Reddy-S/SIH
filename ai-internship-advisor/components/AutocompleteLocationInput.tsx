import React, { useState, useRef, useEffect } from 'react';
import { IconComponents } from './IconComponents';

interface AutocompleteProps {
  suggestions: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  disabled: boolean;
}

const AutocompleteLocationInput: React.FC<AutocompleteProps> = ({
  suggestions,
  value,
  onChange,
  placeholder,
  disabled,
}) => {
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.currentTarget.value;
    onChange(userInput);

    if (userInput) {
      const filtered = suggestions.filter(
        (suggestion) =>
          suggestion.toLowerCase().indexOf(userInput.toLowerCase()) > -1
      );
      setFilteredSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setFilteredSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const onSuggestionClick = (suggestion: string) => {
    onChange(suggestion);
    setFilteredSuggestions([]);
    setShowSuggestions(false);
  };

  return (
    <div className="relative" ref={containerRef}>
      <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
             <IconComponents.LocationPin />
          </span>
          <input
            type="text"
            onChange={handleInputChange}
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition disabled:bg-slate-100 disabled:cursor-not-allowed"
          />
      </div>
      {showSuggestions && value && filteredSuggestions.length ? (
        <ul className="absolute z-10 w-full mt-2 bg-white border border-slate-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {filteredSuggestions.map((suggestion, index) => (
            <li
              key={index}
              onClick={() => onSuggestionClick(suggestion)}
              className="px-4 py-3 hover:bg-slate-100 cursor-pointer"
            >
              {suggestion}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default AutocompleteLocationInput;
