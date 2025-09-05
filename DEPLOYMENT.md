# Deployment Guide for KnowYourRightsAI

This guide covers the complete deployment process for the KnowYourRightsAI application.

## Prerequisites

Before deploying, ensure you have:

1. **Supabase Account** - For database and backend services
2. **OpenAI API Key** - For AI-powered content generation
3. **Pinata Account** - For IPFS storage
4. **Vercel Account** (recommended) - For hosting
5. **Domain** (optional) - For custom domain setup

## Environment Setup

### 1. Supabase Configuration

1. **Create a new Supabase project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and anon key

2. **Set up the database schema**
   
   Run the following SQL in your Supabase SQL editor:

   ```sql
   -- Enable UUID extension
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

   -- Users table
   CREATE TABLE users (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     farcaster_id TEXT UNIQUE NOT NULL,
     selected_state TEXT,
     language_preference TEXT DEFAULT 'en',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Rights data table
   CREATE TABLE rights_data (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     state TEXT NOT NULL,
     language TEXT NOT NULL DEFAULT 'en',
     rights_text TEXT NOT NULL,
     script_to_say TEXT NOT NULL,
     script_not_to_say TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     UNIQUE(state, language)
   );

   -- Rights cards table (for tracking generated cards)
   CREATE TABLE rights_cards (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     state TEXT NOT NULL,
     language TEXT NOT NULL,
     ipfs_hash TEXT NOT NULL,
     content JSONB NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create indexes for better performance
   CREATE INDEX idx_rights_data_state_language ON rights_data(state, language);
   CREATE INDEX idx_users_farcaster_id ON users(farcaster_id);
   CREATE INDEX idx_rights_cards_ipfs_hash ON rights_cards(ipfs_hash);
   ```

3. **Set up Row Level Security (RLS)**
   
   ```sql
   -- Enable RLS on all tables
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   ALTER TABLE rights_data ENABLE ROW LEVEL SECURITY;
   ALTER TABLE rights_cards ENABLE ROW LEVEL SECURITY;

   -- Create policies for public read access to rights_data
   CREATE POLICY "Allow public read access to rights_data" ON rights_data
     FOR SELECT USING (true);

   -- Create policies for public read access to rights_cards
   CREATE POLICY "Allow public read access to rights_cards" ON rights_cards
     FOR SELECT USING (true);

   -- Users can only access their own data
   CREATE POLICY "Users can view own data" ON users
     FOR SELECT USING (auth.uid()::text = farcaster_id);

   CREATE POLICY "Users can update own data" ON users
     FOR UPDATE USING (auth.uid()::text = farcaster_id);

   CREATE POLICY "Users can insert own data" ON users
     FOR INSERT WITH CHECK (auth.uid()::text = farcaster_id);
   ```

### 2. OpenAI API Setup

1. **Get your API key**
   - Go to [platform.openai.com](https://platform.openai.com)
   - Create an API key
   - Set usage limits and billing

2. **Test the API key**
   ```bash
   curl https://api.openai.com/v1/models \
     -H "Authorization: Bearer YOUR_API_KEY"
   ```

### 3. Pinata IPFS Setup

1. **Create a Pinata account**
   - Go to [pinata.cloud](https://pinata.cloud)
   - Sign up for an account

2. **Generate API keys**
   - Go to API Keys section
   - Create a new API key with pinning permissions
   - Note your API Key and Secret API Key

3. **Test the connection**
   ```bash
   curl -X GET https://api.pinata.cloud/data/testAuthentication \
     -H "pinata_api_key: YOUR_API_KEY" \
     -H "pinata_secret_api_key: YOUR_SECRET_KEY"
   ```

## Deployment Options

### Option 1: Vercel (Recommended)

1. **Connect your repository**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository

2. **Configure environment variables**
   
   In your Vercel dashboard, add these environment variables:
   
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   OPENAI_API_KEY=your_openai_api_key
   PINATA_API_KEY=your_pinata_api_key
   PINATA_SECRET_API_KEY=your_pinata_secret_key
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```

3. **Deploy**
   - Vercel will automatically build and deploy
   - Your app will be available at `https://your-app.vercel.app`

4. **Custom domain (optional)**
   - Add your custom domain in Vercel settings
   - Update `NEXT_PUBLIC_APP_URL` to your custom domain

### Option 2: Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Set up environment variables**
   ```bash
   export NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
   export NEXT_PUBLIC_SUPABASE_ANON_KEY="your_supabase_anon_key"
   export OPENAI_API_KEY="your_openai_api_key"
   export PINATA_API_KEY="your_pinata_api_key"
   export PINATA_SECRET_API_KEY="your_pinata_secret_key"
   export NEXT_PUBLIC_APP_URL="https://your-domain.com"
   ```

3. **Start the production server**
   ```bash
   npm start
   ```

## Post-Deployment Configuration

### 1. Test Core Functionality

1. **Test state selection and rights generation**
   - Visit your deployed app
   - Select a state (e.g., "California")
   - Verify rights information is generated

2. **Test rights card generation**
   - Generate a rights card
   - Verify it's stored on IPFS
   - Test the shareable URL

3. **Test Farcaster Frame**
   - Share your app URL in a Farcaster cast
   - Verify the frame displays correctly
   - Test frame interactions

### 2. Performance Optimization

1. **Enable caching**
   - Configure Vercel edge caching
   - Set up Supabase connection pooling

2. **Monitor performance**
   - Set up Vercel Analytics
   - Monitor OpenAI API usage
   - Track IPFS pinning costs

### 3. Security Configuration

1. **Review CORS settings**
   - Ensure API endpoints have proper CORS headers
   - Restrict origins in production

2. **API rate limiting**
   - Implement rate limiting for OpenAI calls
   - Set up Supabase rate limiting

3. **Environment security**
   - Verify all secrets are properly configured
   - Enable Vercel's security headers

## Monitoring and Maintenance

### 1. Set up monitoring

1. **Application monitoring**
   - Vercel Analytics for performance
   - Sentry for error tracking (optional)

2. **API monitoring**
   - OpenAI usage dashboard
   - Supabase metrics
   - Pinata storage usage

### 2. Regular maintenance

1. **Database maintenance**
   - Monitor Supabase storage usage
   - Clean up old rights cards if needed

2. **Content updates**
   - Review and update rights information
   - Add new states or languages

3. **Security updates**
   - Keep dependencies updated
   - Monitor for security advisories

## Troubleshooting

### Common Issues

1. **OpenAI API errors**
   - Check API key validity
   - Verify billing and usage limits
   - Review rate limiting

2. **Supabase connection issues**
   - Verify URL and keys
   - Check RLS policies
   - Review connection limits

3. **IPFS/Pinata issues**
   - Verify API credentials
   - Check pinning limits
   - Test gateway access

4. **Frame not displaying**
   - Verify frame metadata
   - Check image URLs
   - Test frame validator

### Debug Commands

```bash
# Test API endpoints locally
curl http://localhost:3000/api/rights?state=California

# Check build output
npm run build 2>&1 | tee build.log

# Verify environment variables
npm run env-check
```

## Scaling Considerations

### For High Traffic

1. **Database scaling**
   - Upgrade Supabase plan
   - Implement connection pooling
   - Add read replicas

2. **API optimization**
   - Cache OpenAI responses
   - Implement request queuing
   - Add CDN for static assets

3. **IPFS optimization**
   - Use multiple IPFS gateways
   - Implement local caching
   - Consider IPFS cluster

### Cost Optimization

1. **OpenAI costs**
   - Cache generated content
   - Use cheaper models for simple tasks
   - Implement smart retry logic

2. **Supabase costs**
   - Optimize queries
   - Clean up unused data
   - Monitor bandwidth usage

3. **Vercel costs**
   - Optimize build times
   - Use edge functions efficiently
   - Monitor bandwidth usage

## Support

For deployment issues:

1. Check the [GitHub Issues](https://github.com/your-repo/issues)
2. Review the [README.md](README.md) for basic setup
3. Contact the development team

---

**Remember**: This app deals with sensitive legal information. Always test thoroughly before deploying to production and ensure all security measures are in place.
