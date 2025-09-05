'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Language } from '@/types';

interface LanguageSwitcherProps {
  selectedLanguage: Language;
  onLanguageChange: (language: Language) => void;
  variant?: 'default';
  className?: string;
}

export function LanguageSwitcher({ 
  selectedLanguage, 
  onLanguageChange, 
  variant = 'default',
  className 
}: LanguageSwitcherProps) {
  const languages = [
    { code: 'en' as Language, label: 'English', flag: '🇺🇸' },
    { code: 'es' as Language, label: 'Español', flag: '🇪🇸' }
  ];

  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <Globe className="w-4 h-4 text-text-secondary" />
      <div className="flex bg-bg rounded-md p-1 border border-gray-200">
        {languages.map((language) => (
          <button
            key={language.code}
            type="button"
            onClick={() => onLanguageChange(language.code)}
            className={cn(
              'px-3 py-1.5 text-sm font-medium rounded-sm transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1',
              selectedLanguage === language.code
                ? 'bg-primary text-white shadow-sm'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface'
            )}
          >
            <span className="flex items-center space-x-1">
              <span>{language.flag}</span>
              <span>{language.label}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
