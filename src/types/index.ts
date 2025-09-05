// Core data models as specified in the technical specs

export interface User {
  farcasterId: string;
  selectedState: string;
  languagePreference: string;
}

export interface RightsData {
  state: string;
  rightsText: string; // markdown format
  scriptToSay: string; // markdown format
  scriptNotToSay: string; // markdown format
  language: string;
}

// Additional types for the application

export interface RightsCard {
  id: string;
  state: string;
  language: string;
  content: string;
  imageUrl?: string;
  ipfsHash?: string;
  createdAt: string;
}

export interface FrameRequest {
  untrustedData: {
    fid: number;
    url: string;
    messageHash: string;
    timestamp: number;
    network: number;
    buttonIndex: number;
    inputText?: string;
    castId: {
      fid: number;
      hash: string;
    };
  };
  trustedData: {
    messageBytes: string;
  };
}

export interface FrameResponse {
  image: string;
  buttons?: Array<{
    label: string;
    action?: 'post' | 'post_redirect' | 'link';
    target?: string;
  }>;
  input?: {
    text: string;
  };
  postUrl?: string;
}

export type Language = 'en' | 'es';

export type ComponentVariant = 'default' | 'compact' | 'detailed' | 'record' | 'share';

// US States list for state selector
export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
  'Wisconsin', 'Wyoming'
] as const;

export type USState = typeof US_STATES[number];
