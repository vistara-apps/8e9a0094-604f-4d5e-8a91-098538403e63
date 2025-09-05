'use client';

import React, { useState } from 'react';
import { Video, Share2, Download, ExternalLink, Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import { ComponentVariant } from '@/types';

interface ActionButtonsProps {
  onRecord?: () => void;
  onShare?: () => void;
  onGenerateCard?: () => void;
  variant?: ComponentVariant;
  className?: string;
  isGenerating?: boolean;
  shareUrl?: string;
}

export function ActionButtons({ 
  onRecord,
  onShare,
  onGenerateCard,
  variant = 'default',
  className,
  isGenerating = false,
  shareUrl
}: ActionButtonsProps) {
  const [isRecording, setIsRecording] = useState(false);

  const handleRecord = () => {
    setIsRecording(!isRecording);
    onRecord?.();
  };

  const handleShare = () => {
    if (shareUrl) {
      // Copy to clipboard and show notification
      navigator.clipboard.writeText(shareUrl);
      // You could add a toast notification here
    }
    onShare?.();
  };

  if (variant === 'record') {
    return (
      <div className={cn('flex justify-center', className)}>
        <button
          type="button"
          onClick={handleRecord}
          className={cn(
            'flex items-center space-x-2 px-6 py-3 rounded-lg font-medium',
            'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
            isRecording
              ? 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 animate-pulse'
              : 'bg-primary text-white hover:bg-primary/90 focus:ring-primary'
          )}
        >
          <Video className="w-5 h-5" />
          <span>{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
        </button>
      </div>
    );
  }

  if (variant === 'share') {
    return (
      <div className={cn('flex justify-center space-x-3', className)}>
        <button
          type="button"
          onClick={handleShare}
          className={cn(
            'flex items-center space-x-2 px-4 py-2 rounded-md font-medium',
            'bg-accent text-white hover:bg-accent/90',
            'transition-colors duration-200',
            'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2'
          )}
        >
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </button>
        
        {shareUrl && (
          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'flex items-center space-x-2 px-4 py-2 rounded-md font-medium',
              'bg-primary text-white hover:bg-primary/90',
              'transition-colors duration-200',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'
            )}
          >
            <ExternalLink className="w-4 h-4" />
            <span>View</span>
          </a>
        )}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3', className)}>
      {/* Emergency Recording Button */}
      <button
        type="button"
        onClick={handleRecord}
        className={cn(
          'flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium',
          'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
          'border-2',
          isRecording
            ? 'bg-red-600 text-white border-red-600 hover:bg-red-700 focus:ring-red-500 animate-pulse'
            : 'bg-surface text-red-600 border-red-600 hover:bg-red-50 focus:ring-red-500'
        )}
      >
        <Video className="w-5 h-5" />
        <span className="font-semibold">
          {isRecording ? 'RECORDING...' : 'EMERGENCY RECORD'}
        </span>
      </button>

      {/* Generate Rights Card Button */}
      <button
        type="button"
        onClick={onGenerateCard}
        disabled={isGenerating}
        className={cn(
          'flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium',
          'bg-primary text-white hover:bg-primary/90',
          'transition-colors duration-200',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed'
        )}
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Generating...</span>
          </>
        ) : (
          <>
            <Download className="w-5 h-5" />
            <span>Generate Rights Card</span>
          </>
        )}
      </button>

      {/* Share Button */}
      <button
        type="button"
        onClick={handleShare}
        className={cn(
          'flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium',
          'bg-accent text-white hover:bg-accent/90',
          'transition-colors duration-200',
          'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2'
        )}
      >
        <Share2 className="w-5 h-5" />
        <span>Share Rights Info</span>
      </button>
    </div>
  );
}
