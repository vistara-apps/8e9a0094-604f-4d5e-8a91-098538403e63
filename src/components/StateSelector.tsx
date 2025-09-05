'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';
import { US_STATES, USState } from '@/types';

interface StateSelectorProps {
  selectedState?: string;
  onStateChange: (state: string) => void;
  variant?: 'default';
  className?: string;
}

export function StateSelector({ 
  selectedState, 
  onStateChange, 
  variant = 'default',
  className 
}: StateSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStates = US_STATES.filter(state =>
    state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStateSelect = (state: string) => {
    onStateChange(state);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className={cn('relative w-full', className)}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full flex items-center justify-between',
          'px-4 py-3 bg-surface border border-gray-200 rounded-md',
          'text-left text-text-primary hover:border-primary',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          'transition-colors duration-200',
          'shadow-sm'
        )}
      >
        <span className={cn(
          selectedState ? 'text-text-primary' : 'text-text-secondary'
        )}>
          {selectedState || 'Select your state'}
        </span>
        <ChevronDown 
          className={cn(
            'w-5 h-5 text-text-secondary transition-transform duration-200',
            isOpen && 'transform rotate-180'
          )} 
        />
      </button>

      {isOpen && (
        <div className={cn(
          'absolute z-50 w-full mt-1 bg-surface border border-gray-200',
          'rounded-md shadow-card max-h-60 overflow-hidden',
          'animate-fade-in'
        )}>
          <div className="p-2 border-b border-gray-100">
            <input
              type="text"
              placeholder="Search states..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={cn(
                'w-full px-3 py-2 text-sm border border-gray-200 rounded-sm',
                'focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary',
                'bg-bg text-text-primary placeholder-text-secondary'
              )}
            />
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filteredStates.length > 0 ? (
              filteredStates.map((state) => (
                <button
                  key={state}
                  type="button"
                  onClick={() => handleStateSelect(state)}
                  className={cn(
                    'w-full px-4 py-2 text-left text-sm hover:bg-bg',
                    'focus:outline-none focus:bg-bg transition-colors duration-100',
                    selectedState === state && 'bg-primary/10 text-primary font-medium'
                  )}
                >
                  {state}
                </button>
              ))
            ) : (
              <div className="px-4 py-2 text-sm text-text-secondary">
                No states found
              </div>
            )}
          </div>
        </div>
      )}

      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
