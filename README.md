# S673 NatHack C3 Event Portal

A web application to display teams and participants for the S673 NatHack C3 event, integrated with Airtable.

## Features

- **Teams Page**: View all participating teams with their descriptions, problem statements, and team members
- **Participants Page**: View all individual participants with their personality test results and team assignments
- **Responsive Design**: Modern, gradient-themed UI that works on all devices

## Prerequisites

- Node.js 18+ installed
- An Airtable account with your event data
- Airtable API key and Base ID

## Airtable Setup

### Required Tables

Your Airtable base should have two tables:

1. **NatHack Team Registrations** with fields:
   - Team (text)
   - Brief Description (long text)
   - Chosen Problem Statement (long text)
   - Member 1 Name (text)
   - Member 2 Name (text)
   - Member 3 Name (text)
   - Member 4 Name (text)
   - Member 5 Name (text)

2. **Individual Data** with fields:
   - Name (text)
   - Personality Test Results (text)
   - Team (text)

### Getting Your Airtable Credentials

1. **API Key**:
   - Go to https://airtable.com/account
   - Generate a personal access token with `data.records:read` scope for your base

2. **Base ID**:
   - Open your Airtable base
   - Go to Help → API Documentation
   - The Base ID is shown in the introduction (looks like `appXXXXXXXXXXXXXX`)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd S673
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

4. Edit `.env` and add your Airtable credentials:
```env
AIRTABLE_API_KEY=your_api_key_here
AIRTABLE_BASE_ID=your_base_id_here
AIRTABLE_TEAM_TABLE_NAME=NatHack Team Registrations
AIRTABLE_INDIVIDUAL_TABLE_NAME=Individual Data
```

## Running the Application

### Development Mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
S673/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   ├── teams/
│   │   └── page.tsx         # Teams page
│   └── individuals/
│       └── page.tsx         # Participants page
├── lib/
│   └── airtable.ts          # Airtable API integration
├── .env                     # Environment variables (create this)
├── .env.example             # Example environment variables
├── next.config.js           # Next.js configuration
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript configuration
└── README.md                # This file
```

## Deployment

This app can be deployed to Vercel, Netlify, or any platform that supports Next.js:

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy!

### Other Platforms

Make sure to:
- Set Node.js version to 18 or higher
- Add all environment variables from `.env`
- Run `npm run build` as the build command
- Use `npm start` as the start command

## Customization

### Styling

Edit `app/globals.css` to customize colors, fonts, and layout. The current theme uses a purple gradient (`#667eea` to `#764ba2`).

### Field Names

If your Airtable field names are different, update the mappings in `lib/airtable.ts`:

```typescript
// Example: if your field is called "Team Name" instead of "Team"
team: record.get('Team Name') as string || '',
```

## Troubleshooting

### "Failed to load teams/participants"

- Verify your Airtable API key is correct
- Check that the Base ID matches your Airtable base
- Ensure table names in `.env` match your Airtable exactly (case-sensitive)
- Verify your API key has read permissions for the base

### Data not displaying

- Check the browser console for errors
- Verify field names in Airtable match those in `lib/airtable.ts`
- Ensure you have data in your Airtable tables

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Airtable**: Database and API
- **CSS**: Custom styling with gradients and animations

## License

MIT
