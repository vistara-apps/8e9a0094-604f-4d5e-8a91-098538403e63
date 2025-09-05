'use client';

import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Info } from 'lucide-react';
import { StateSelector } from '@/components/StateSelector';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { RightsDisplayCard } from '@/components/RightsDisplayCard';
import { ActionButtons } from '@/components/ActionButtons';
import { RightsData, Language } from '@/types';
import { cn } from '@/utils/cn';

export default function HomePage() {
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('en');
  const [rightsData, setRightsData] = useState<RightsData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingCard, setIsGeneratingCard] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string>('');

  // Fetch rights data when state or language changes
  useEffect(() => {
    if (selectedState) {
      fetchRightsData();
    }
  }, [selectedState, selectedLanguage]);

  const fetchRightsData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/rights?state=${encodeURIComponent(selectedState)}&language=${selectedLanguage}`);
      const result = await response.json();
      
      if (response.ok) {
        setRightsData(result.data);
      } else {
        setError(result.error || 'Failed to fetch rights data');
      }
    } catch (err) {
      setError('Network error occurred');
      console.error('Error fetching rights data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateCard = async () => {
    if (!rightsData) return;
    
    setIsGeneratingCard(true);
    
    try {
      const response = await fetch('/api/generate-card', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          rightsData,
          state: selectedState,
          language: selectedLanguage,
        }),
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setShareUrl(result.data.frameUrl);
        // You could show a success message or modal here
        alert('Rights card generated successfully! You can now share it.');
      } else {
        setError(result.error || 'Failed to generate rights card');
      }
    } catch (err) {
      setError('Network error occurred');
      console.error('Error generating rights card:', err);
    } finally {
      setIsGeneratingCard(false);
    }
  };

  const handleShare = () => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl);
      alert('Share URL copied to clipboard!');
    } else if (rightsData) {
      const shareText = `Know Your Rights in ${selectedState}! Get state-specific legal guidance at ${window.location.origin}`;
      navigator.clipboard.writeText(shareText);
      alert('Share text copied to clipboard!');
    }
  };

  const handleRecord = () => {
    // In a real implementation, this would start recording
    alert('Recording feature would be implemented here. This is a demo.');
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-text-primary">
                KnowYourRightsAI
              </h1>
              <p className="text-text-secondary mt-1">
                Your pocket legal advisor for critical moments
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Controls Section */}
        <div className="card p-6 mb-8">
          <h2 className="text-2xl font-semibold text-text-primary mb-6">
            Get Your State-Specific Rights
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Select Your State
              </label>
              <StateSelector
                selectedState={selectedState}
                onStateChange={setSelectedState}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Choose Language
              </label>
              <LanguageSwitcher
                selectedLanguage={selectedLanguage}
                onLanguageChange={setSelectedLanguage}
              />
            </div>
          </div>

          {/* Emergency Notice */}
          <div className="mt-6 bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-red-800">
                <p className="font-medium mb-1">Emergency Situation?</p>
                <p>
                  If you're currently in an interaction with law enforcement, 
                  stay calm and use the emergency recording feature below. 
                  Your safety is the top priority.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="card p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-text-secondary">Loading your rights information...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="card p-6 mb-8 border-red-200 bg-red-50">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <p className="text-red-800 font-medium">Error</p>
            </div>
            <p className="text-red-700 mt-2">{error}</p>
            <button
              onClick={fetchRightsData}
              className="btn-primary mt-4"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Rights Display */}
        {rightsData && !isLoading && (
          <div className="space-y-8">
            <RightsDisplayCard rightsData={rightsData} />
            
            {/* Action Buttons */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                Take Action
              </h3>
              <ActionButtons
                onRecord={handleRecord}
                onShare={handleShare}
                onGenerateCard={handleGenerateCard}
                isGenerating={isGeneratingCard}
                shareUrl={shareUrl}
              />
            </div>
          </div>
        )}

        {/* Information Section */}
        {!selectedState && (
          <div className="card p-6">
            <div className="flex items-start space-x-3">
              <Info className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  How KnowYourRightsAI Works
                </h3>
                <div className="space-y-4 text-text-primary">
                  <div>
                    <h4 className="font-medium mb-1">1. Select Your State</h4>
                    <p className="text-sm text-text-secondary">
                      Choose your state to get location-specific legal rights and guidance.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">2. Choose Your Language</h4>
                    <p className="text-sm text-text-secondary">
                      Available in English and Spanish for better accessibility.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">3. Learn Your Rights</h4>
                    <p className="text-sm text-text-secondary">
                      Get clear, actionable information about your constitutional rights.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">4. Share & Save</h4>
                    <p className="text-sm text-text-secondary">
                      Generate shareable rights cards and access emergency tools.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-sm text-text-secondary mb-2">
              © 2024 KnowYourRightsAI. Educational purposes only.
            </p>
            <p className="text-xs text-text-secondary">
              This information does not constitute legal advice. 
              For specific legal guidance, consult with a qualified attorney.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
