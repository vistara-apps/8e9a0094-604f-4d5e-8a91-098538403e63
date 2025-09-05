import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generate state-specific legal scripts using OpenAI
 */
export async function generateLegalScripts(state: string, language: string = 'en') {
  try {
    const prompt = `Generate legal rights information and scripts for interactions with law enforcement in ${state}, United States. 

Please provide:
1. A clear, concise summary of key rights during police interactions
2. What TO SAY - helpful, respectful phrases that protect rights
3. What NOT TO SAY - phrases that could be harmful or waive rights

Format the response as JSON with the following structure:
{
  "rightsText": "markdown formatted text explaining key rights",
  "scriptToSay": "markdown formatted list of what to say",
  "scriptNotToSay": "markdown formatted list of what not to say"
}

Language: ${language === 'es' ? 'Spanish' : 'English'}
Keep the tone professional, clear, and accessible. Focus on constitutional rights and practical advice.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a legal expert specializing in constitutional rights and police interactions. Provide accurate, helpful information that empowers citizens while promoting respectful interactions with law enforcement.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    return JSON.parse(response);
  } catch (error) {
    console.error('Error generating legal scripts:', error);
    throw error;
  }
}

/**
 * Generate a concise rights card summary
 */
export async function generateRightsCardSummary(rightsData: any, state: string, language: string = 'en') {
  try {
    const prompt = `Create a concise, shareable summary of legal rights for ${state} based on this information:

Rights: ${rightsData.rightsText}
What to say: ${rightsData.scriptToSay}
What not to say: ${rightsData.scriptNotToSay}

Create a brief, impactful summary suitable for sharing on social media. Include:
- 3-4 key rights
- 2-3 essential phrases to remember
- 1-2 things to avoid saying

Language: ${language === 'es' ? 'Spanish' : 'English'}
Keep it under 280 characters if possible, but prioritize clarity and usefulness.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are creating shareable legal rights summaries. Make them clear, actionable, and memorable.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.2,
      max_tokens: 500,
    });

    return completion.choices[0]?.message?.content || '';
  } catch (error) {
    console.error('Error generating rights card summary:', error);
    throw error;
  }
}

/**
 * Translate content to Spanish
 */
export async function translateToSpanish(content: string) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a professional translator specializing in legal and civil rights content. Translate the following content to Spanish, maintaining the legal accuracy and tone.'
        },
        {
          role: 'user',
          content: `Translate this content to Spanish: ${content}`
        }
      ],
      temperature: 0.1,
      max_tokens: 2000,
    });

    return completion.choices[0]?.message?.content || '';
  } catch (error) {
    console.error('Error translating content:', error);
    throw error;
  }
}
