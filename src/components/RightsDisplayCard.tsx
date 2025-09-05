'use client';

import React from 'react';
import { Shield, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { cn } from '@/utils/cn';
import { RightsData, ComponentVariant } from '@/types';

interface RightsDisplayCardProps {
  rightsData: RightsData;
  variant?: ComponentVariant;
  className?: string;
}

export function RightsDisplayCard({ 
  rightsData, 
  variant = 'detailed',
  className 
}: RightsDisplayCardProps) {
  const renderMarkdown = (text: string) => {
    // Simple markdown rendering for lists and basic formatting
    return text
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('- ')) {
          return (
            <li key={index} className="ml-4 mb-1">
              {line.substring(2)}
            </li>
          );
        }
        if (line.startsWith('## ')) {
          return (
            <h3 key={index} className="text-lg font-semibold mt-4 mb-2 text-text-primary">
              {line.substring(3)}
            </h3>
          );
        }
        if (line.startsWith('### ')) {
          return (
            <h4 key={index} className="text-base font-medium mt-3 mb-2 text-text-primary">
              {line.substring(4)}
            </h4>
          );
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        return (
          <p key={index} className="mb-2 text-text-primary leading-relaxed">
            {line}
          </p>
        );
      });
  };

  if (variant === 'compact') {
    return (
      <div className={cn(
        'bg-surface border border-gray-200 rounded-lg p-4 shadow-card',
        'animate-fade-in',
        className
      )}>
        <div className="flex items-center space-x-2 mb-3">
          <Shield className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-text-primary">
            Your Rights in {rightsData.state}
          </h2>
        </div>
        <div className="space-y-3">
          <div className="text-sm text-text-secondary">
            {renderMarkdown(rightsData.rightsText.substring(0, 200) + '...')}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      'bg-surface border border-gray-200 rounded-lg shadow-card',
      'animate-fade-in',
      className
    )}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <Shield className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-text-primary">
              Your Rights in {rightsData.state}
            </h2>
            <p className="text-sm text-text-secondary mt-1">
              Know your constitutional rights during police interactions
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Rights Overview */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Shield className="w-5 h-5 text-accent" />
            <h3 className="text-xl font-semibold text-text-primary">Your Constitutional Rights</h3>
          </div>
          <div className="bg-accent/5 border border-accent/20 rounded-md p-4">
            <div className="text-base leading-relaxed">
              {renderMarkdown(rightsData.rightsText)}
            </div>
          </div>
        </div>

        {/* What to Say */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h3 className="text-xl font-semibold text-text-primary">What TO Say</h3>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <div className="text-base leading-relaxed">
              {renderMarkdown(rightsData.scriptToSay)}
            </div>
          </div>
        </div>

        {/* What NOT to Say */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <XCircle className="w-5 h-5 text-red-600" />
            <h3 className="text-xl font-semibold text-text-primary">What NOT to Say</h3>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <div className="text-base leading-relaxed">
              {renderMarkdown(rightsData.scriptNotToSay)}
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <div className="flex items-start space-x-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-yellow-800">
              <p className="font-medium mb-1">Important Legal Notice</p>
              <p>
                This information is for educational purposes only and does not constitute legal advice. 
                Laws may vary by jurisdiction and situation. For specific legal guidance, consult with 
                a qualified attorney.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
