import { NextRequest, NextResponse } from 'next/server';
import { generateRightsCardSummary } from '@/lib/openai';
import { createAndPinRightsCard } from '@/lib/pinata';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { rightsData, state, language = 'en' } = body;

    if (!rightsData || !state) {
      return NextResponse.json(
        { error: 'Rights data and state are required' },
        { status: 400 }
      );
    }

    // Generate a concise summary for the rights card
    const summary = await generateRightsCardSummary(rightsData, state, language);

    // Create the rights card data
    const cardData = {
      ...rightsData,
      summary,
      generatedAt: new Date().toISOString()
    };

    // Pin the rights card to IPFS
    const pinResult = await createAndPinRightsCard(cardData, state, language);

    if (!pinResult.success) {
      return NextResponse.json(
        { error: 'Failed to create rights card', details: pinResult.error },
        { status: 500 }
      );
    }

    // Generate a shareable Farcaster Frame URL
    const frameUrl = `${process.env.NEXT_PUBLIC_APP_URL}/frame/rights-card/${pinResult.ipfsHash}`;

    return NextResponse.json({
      success: true,
      data: {
        rightsCard: pinResult.rightsCard,
        ipfsHash: pinResult.ipfsHash,
        ipfsUrl: pinResult.url,
        frameUrl,
        summary
      }
    });
  } catch (error) {
    console.error('Error generating rights card:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
