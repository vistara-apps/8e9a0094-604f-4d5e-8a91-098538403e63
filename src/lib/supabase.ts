import { createClient } from '@supabase/supabase-js';
import { RightsData } from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Fetch rights data for a specific state and language
 */
export async function getRightsData(state: string, language: string = 'en'): Promise<RightsData | null> {
  try {
    const { data, error } = await supabase
      .from('rights_data')
      .select('*')
      .eq('state', state)
      .eq('language', language)
      .single();

    if (error) {
      console.error('Error fetching rights data:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in getRightsData:', error);
    return null;
  }
}

/**
 * Get all available states with rights data
 */
export async function getAvailableStates(): Promise<string[]> {
  try {
    const { data, error } = await supabase
      .from('rights_data')
      .select('state')
      .eq('language', 'en');

    if (error) {
      console.error('Error fetching available states:', error);
      return [];
    }

    return [...new Set(data.map(item => item.state))];
  } catch (error) {
    console.error('Error in getAvailableStates:', error);
    return [];
  }
}

/**
 * Store user preferences
 */
export async function storeUserPreferences(farcasterId: string, selectedState: string, languagePreference: string) {
  try {
    const { error } = await supabase
      .from('users')
      .upsert({
        farcaster_id: farcasterId,
        selected_state: selectedState,
        language_preference: languagePreference,
        updated_at: new Date().toISOString()
      });

    if (error) {
      console.error('Error storing user preferences:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in storeUserPreferences:', error);
    return false;
  }
}

/**
 * Get user preferences
 */
export async function getUserPreferences(farcasterId: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('farcaster_id', farcasterId)
      .single();

    if (error) {
      console.error('Error fetching user preferences:', error);
      return null;
    }

    return {
      farcasterId: data.farcaster_id,
      selectedState: data.selected_state,
      languagePreference: data.language_preference
    };
  } catch (error) {
    console.error('Error in getUserPreferences:', error);
    return null;
  }
}
