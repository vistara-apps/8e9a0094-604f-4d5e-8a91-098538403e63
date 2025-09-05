# KnowYourRightsAI 🛡️

**Your pocket legal advisor for critical moments.**

A production-ready Next.js Base Mini App that provides users with state-specific legal rights and scripts for interactions with law enforcement, along with instant action tools. Built as a Farcaster Frame app with full web interface support.

## 🚀 Features

### Core Features

1. **State-Specific Rights & Scripts**
   - Clear, concise, and actionable information about user's rights when stopped by police
   - 'What to say' and 'what not to say' scripts tailored to their current state
   - Content available in both English and Spanish
   - AI-powered content generation using OpenAI

2. **Instant Action Tools**
   - Quick-access emergency recording button
   - Option to quickly share a 'rights card' to trusted contacts or on Farcaster
   - Real-time interaction support

3. **Shareable Rights Cards**
   - Generates visually appealing, one-page 'rights card' summaries
   - Stored on IPFS via Pinata for decentralized access
   - Shareable via Farcaster Frames or other platforms
   - Permanent, tamper-proof storage

### Technical Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom design system
- **Farcaster Frame** integration
- **OpenAI API** for content generation
- **Supabase** for data storage
- **Pinata/IPFS** for decentralized content storage
- **Responsive design** optimized for mobile and desktop
- **Production-ready** with proper error handling and loading states

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Database**: Supabase (PostgreSQL)
- **AI**: OpenAI GPT-4 for content generation
- **Storage**: Pinata for IPFS pinning
- **Frame**: Farcaster Frame protocol
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd knowyourrightsai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

   # OpenAI Configuration
   OPENAI_API_KEY=your_openai_api_key

   # Pinata Configuration (for IPFS)
   PINATA_API_KEY=your_pinata_api_key
   PINATA_SECRET_API_KEY=your_pinata_secret_api_key

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up the database**
   
   Create the following tables in your Supabase database:

   ```sql
   -- Users table
   CREATE TABLE users (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     farcaster_id TEXT UNIQUE NOT NULL,
     selected_state TEXT,
     language_preference TEXT DEFAULT 'en',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Rights data table
   CREATE TABLE rights_data (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     state TEXT NOT NULL,
     language TEXT NOT NULL DEFAULT 'en',
     rights_text TEXT NOT NULL,
     script_to_say TEXT NOT NULL,
     script_not_to_say TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     UNIQUE(state, language)
   );

   -- Rights cards table (optional, for tracking generated cards)
   CREATE TABLE rights_cards (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     state TEXT NOT NULL,
     language TEXT NOT NULL,
     ipfs_hash TEXT NOT NULL,
     content JSONB NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### Web Interface

1. **Select Your State**: Choose your state from the dropdown to get location-specific information
2. **Choose Language**: Switch between English and Spanish
3. **View Rights**: Get detailed information about your constitutional rights
4. **Generate Rights Card**: Create a shareable summary card stored on IPFS
5. **Emergency Tools**: Access quick recording and sharing features

### Farcaster Frame

The app automatically works as a Farcaster Frame when shared on the platform:

1. Share the app URL in a Farcaster cast
2. Users can interact directly within the frame
3. Generate and share rights cards without leaving Farcaster

## 🏗️ Architecture

### Data Model

```typescript
interface User {
  farcasterId: string;
  selectedState: string;
  languagePreference: string;
}

interface RightsData {
  state: string;
  rightsText: string; // markdown format
  scriptToSay: string; // markdown format
  scriptNotToSay: string; // markdown format
  language: string;
}
```

### API Endpoints

- `GET/POST /api/rights` - Fetch or generate rights data for a state
- `POST /api/generate-card` - Generate and pin rights card to IPFS
- `GET/POST /api/frame` - Farcaster Frame interactions

### Components

- `StateSelector` - Searchable state selection dropdown
- `LanguageSwitcher` - English/Spanish language toggle
- `RightsDisplayCard` - Formatted display of rights information
- `ActionButtons` - Emergency recording and sharing controls

## 🎨 Design System

The app uses a custom design system built with Tailwind CSS:

```css
Colors:
- Background: hsl(220, 15%, 95%)
- Primary: hsl(210, 80%, 50%)
- Accent: hsl(140, 70%, 45%)
- Surface: hsl(220, 15%, 100%)
- Text Primary: hsl(220, 15%, 10%)
- Text Secondary: hsl(220, 15%, 40%)

Spacing: 4px, 8px, 16px
Border Radius: 4px, 8px, 12px
Shadows: 0 4px 12px hsla(220, 15%, 10%, 0.1)
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in the Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy your app

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `OPENAI_API_KEY` | OpenAI API key for content generation | Yes |
| `PINATA_API_KEY` | Pinata API key for IPFS | Yes |
| `PINATA_SECRET_API_KEY` | Pinata secret key | Yes |
| `NEXT_PUBLIC_APP_URL` | Your app's public URL | Yes |

### Customization

- **Design System**: Modify `tailwind.config.js` and `src/app/globals.css`
- **Content**: Update rights data in Supabase or modify OpenAI prompts
- **Components**: Customize UI components in `src/components/`
- **API Logic**: Modify API routes in `src/app/api/`

## 📱 Mobile Optimization

The app is fully responsive and optimized for mobile devices:

- Touch-friendly interface
- Optimized for emergency use
- Fast loading times
- Offline-capable rights cards via IPFS

## 🔒 Security & Privacy

- **No personal data storage** beyond user preferences
- **Decentralized storage** for rights cards via IPFS
- **Client-side recording** (when implemented)
- **Educational content only** - not legal advice

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Legal Disclaimer

This application is for educational purposes only and does not constitute legal advice. The information provided should not be used as a substitute for professional legal counsel. Laws vary by jurisdiction and situation. For specific legal guidance, consult with a qualified attorney.

## 🆘 Support

For support, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ for civil rights and community safety.**
