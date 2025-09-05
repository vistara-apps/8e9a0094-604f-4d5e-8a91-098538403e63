import { NextRequest, NextResponse } from 'next/server';
import { getRightsData } from '@/lib/supabase';
import { generateLegalScripts } from '@/lib/openai';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get('state');
    const language = searchParams.get('language') || 'en';

    if (!state) {
      return NextResponse.json(
        { error: 'State parameter is required' },
        { status: 400 }
      );
    }

    // First try to get data from Supabase
    let rightsData = await getRightsData(state, language);

    // If no data found, generate using OpenAI
    if (!rightsData) {
      console.log(`Generating rights data for ${state} in ${language}`);
      
      try {
        const generatedData = await generateLegalScripts(state, language);
        
        rightsData = {
          state,
          language,
          rightsText: generatedData.rightsText,
          scriptToSay: generatedData.scriptToSay,
          scriptNotToSay: generatedData.scriptNotToSay
        };

        // TODO: Optionally store the generated data in Supabase for future use
        // This would require implementing a function to save rights data
        
      } catch (openaiError) {
        console.error('Error generating rights data:', openaiError);
        return NextResponse.json(
          { error: 'Failed to generate rights information' },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ data: rightsData });
  } catch (error) {
    console.error('Error in rights API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { state, language = 'en', forceRegenerate = false } = body;

    if (!state) {
      return NextResponse.json(
        { error: 'State is required' },
        { status: 400 }
      );
    }

    let rightsData;

    if (forceRegenerate) {
      // Force regeneration using OpenAI
      const generatedData = await generateLegalScripts(state, language);
      
      rightsData = {
        state,
        language,
        rightsText: generatedData.rightsText,
        scriptToSay: generatedData.scriptToSay,
        scriptNotToSay: generatedData.scriptNotToSay
      };
    } else {
      // Try Supabase first, then OpenAI
      rightsData = await getRightsData(state, language);
      
      if (!rightsData) {
        const generatedData = await generateLegalScripts(state, language);
        
        rightsData = {
          state,
          language,
          rightsText: generatedData.rightsText,
          scriptToSay: generatedData.scriptToSay,
          scriptNotToSay: generatedData.scriptNotToSay
        };
      }
    }

    return NextResponse.json({ data: rightsData });
  } catch (error) {
    console.error('Error in rights POST API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
