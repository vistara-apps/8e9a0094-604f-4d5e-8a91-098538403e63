import { NextRequest, NextResponse } from 'next/server';
import { FrameRequest } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: FrameRequest = await request.json();
    const { untrustedData } = body;
    
    const buttonIndex = untrustedData.buttonIndex;
    const inputText = untrustedData.inputText;
    const fid = untrustedData.fid;

    // Handle different button interactions
    switch (buttonIndex) {
      case 1: // Select State button
        return handleStateSelection(inputText, fid);
      
      case 2: // View Rights button
        return handleViewRights(inputText, fid);
      
      case 3: // Generate Card button
        return handleGenerateCard(inputText, fid);
      
      case 4: // Share button
        return handleShare(inputText, fid);
      
      default:
        return getInitialFrame();
    }
  } catch (error) {
    console.error('Error in frame API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return getInitialFrame();
}

function getInitialFrame() {
  const frameHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/welcome" />
        <meta property="fc:frame:button:1" content="Get Started" />
        <meta property="fc:frame:button:2" content="Learn More" />
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame" />
        <meta property="fc:frame:input:text" content="Enter your state (e.g., California)" />
        <title>KnowYourRightsAI - Your Pocket Legal Advisor</title>
      </head>
      <body>
        <h1>KnowYourRightsAI</h1>
        <p>Your pocket legal advisor for critical moments.</p>
      </body>
    </html>
  `;

  return new NextResponse(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}

async function handleStateSelection(state: string | undefined, fid: number) {
  if (!state) {
    return getStateInputFrame();
  }

  const frameHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/state-selected?state=${encodeURIComponent(state)}" />
        <meta property="fc:frame:button:1" content="View Rights (English)" />
        <meta property="fc:frame:button:2" content="Ver Derechos (Español)" />
        <meta property="fc:frame:button:3" content="Change State" />
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/rights?state=${encodeURIComponent(state)}" />
        <title>KnowYourRightsAI - ${state}</title>
      </head>
      <body>
        <h1>Rights for ${state}</h1>
        <p>Select your preferred language to view your rights.</p>
      </body>
    </html>
  `;

  return new NextResponse(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}

function getStateInputFrame() {
  const frameHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/select-state" />
        <meta property="fc:frame:button:1" content="Select State" />
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame" />
        <meta property="fc:frame:input:text" content="Enter your state name" />
        <title>KnowYourRightsAI - Select State</title>
      </head>
      <body>
        <h1>Select Your State</h1>
        <p>Enter your state name to get specific legal rights information.</p>
      </body>
    </html>
  `;

  return new NextResponse(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}

async function handleViewRights(state: string | undefined, fid: number) {
  // This would integrate with the rights API
  const frameHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/rights?state=${encodeURIComponent(state || '')}" />
        <meta property="fc:frame:button:1" content="Generate Rights Card" />
        <meta property="fc:frame:button:2" content="Share" />
        <meta property="fc:frame:button:3" content="Back" />
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/card" />
        <title>KnowYourRightsAI - Your Rights</title>
      </head>
      <body>
        <h1>Your Rights</h1>
        <p>Legal rights information for your state.</p>
      </body>
    </html>
  `;

  return new NextResponse(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}

async function handleGenerateCard(state: string | undefined, fid: number) {
  // This would integrate with the generate-card API
  const frameHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/card-generated" />
        <meta property="fc:frame:button:1" content="Share on Farcaster" />
        <meta property="fc:frame:button:2" content="View Full Rights" />
        <meta property="fc:frame:button:3" content="Generate New" />
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/share" />
        <title>KnowYourRightsAI - Rights Card Generated</title>
      </head>
      <body>
        <h1>Rights Card Generated</h1>
        <p>Your shareable rights card has been created and stored on IPFS.</p>
      </body>
    </html>
  `;

  return new NextResponse(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}

async function handleShare(state: string | undefined, fid: number) {
  const frameHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/shared" />
        <meta property="fc:frame:button:1" content="Create New Card" />
        <meta property="fc:frame:button:2" content="Back to Rights" />
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_APP_URL}/api/frame" />
        <title>KnowYourRightsAI - Shared</title>
      </head>
      <body>
        <h1>Rights Shared</h1>
        <p>Your rights information has been shared successfully.</p>
      </body>
    </html>
  `;

  return new NextResponse(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}
