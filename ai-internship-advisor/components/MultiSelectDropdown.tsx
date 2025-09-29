import React, { useState, useRef, useEffect } from 'react';
import { IconComponents } from './IconComponents';

interface MultiSelectDropdownProps {
  options: string[];
  selectedOptions: string[];
  onChange: (selected: string[]) => void;
  placeholder: string;
  popularOptions?: string[];
  searchPlaceholder: string;
}

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  options,
  selectedOptions,
  onChange,
  placeholder,
  popularOptions = [],
  searchPlaceholder,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Focus input when dropdown opens
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
        setSearchTerm(''); // Reset search on close
    }
  }, [isOpen]);

  const handleToggle = (option: string) => {
    const newSelectedOptions = selectedOptions.includes(option)
      ? selectedOptions.filter((item) => item !== option)
      : [...selectedOptions, option];
    onChange(newSelectedOptions);
  };
  
  const handleRemove = (option: string, e: React.MouseEvent) => {
      e.stopPropagation();
      const newSelectedOptions = selectedOptions.filter((item) => item !== option);
      onChange(newSelectedOptions);
  }
  
  const filteredOptions = options.filter(option => 
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const popularUnselected = popularOptions.filter(opt => !selectedOptions.includes(opt));
  const otherUnselected = options.filter(opt => !popularOptions.includes(opt) && !selectedOptions.includes(opt));


  const renderOption = (option: string) => (
    <li
      key={option}
      onClick={() => handleToggle(option)}
      className="px-4 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3"
    >
      <input
        type="checkbox"
        checked={selectedOptions.includes(option)}
        readOnly
        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
      />
      <span>{option}</span>
    </li>
  );

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition flex justify-between items-center cursor-pointer min-h-[50px]"
      >
        <div className="flex flex-wrap gap-2">
            {selectedOptions.length > 0 ? (
                selectedOptions.map(option => (
                    <span key={option} className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full flex items-center gap-2">
                        {option}
                        <button type="button" onClick={(e) => handleRemove(option, e)} className="text-blue-600 hover:text-blue-800">
                            <IconComponents.Close />
                        </button>
                    </span>
                ))
            ) : (
                <span className="text-slate-400">{placeholder}</span>
            )}
        </div>
        <IconComponents.ChevronDown />
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-2 bg-white border border-slate-300 rounded-lg shadow-lg">
          <div className="p-2 border-b border-slate-200">
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <ul className="max-h-52 overflow-y-auto">
            {searchTerm ? (
                filteredOptions.map(renderOption)
            ) : (
              <>
                {popularUnselected.length > 0 && (
                    <>
                        <li className="px-4 pt-2 pb-1 text-xs font-bold text-slate-500 uppercase">Top Suggestions</li>
                        {popularUnselected.map(renderOption)}
                        {otherUnselected.length > 0 && <li className="border-t border-slate-200 my-1"></li>}
                    </>
                )}
                {otherUnselected.map(renderOption)}
              </>
            )}
            {searchTerm && filteredOptions.length === 0 && (
                <li className="px-4 py-3 text-sm text-slate-500">No results found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;