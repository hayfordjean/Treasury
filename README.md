# Treasury

AI-native financial management platform for SMBs. Built with Next.js, TypeScript, Tailwind CSS, and Claude AI.

## Features

- **Dashboard** - Real-time cash position, burn rate, runway, and cash flow visualization
- **Transactions** - Full transaction table with search, filters, sorting, and bulk categorization
- **Accounts** - Connected account management with balance tracking
- **Cash Flow** - Monthly breakdown, category analysis, and 90-day forecasting with scenario planning
- **AI Chat** - Conversational interface to query your financial data using Claude AI
- **Settings** - Company profile, team management, notifications, and data export

## Tech Stack

- **Frontend**: React 19, Next.js 16, TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI primitives
- **Charts**: Recharts
- **AI**: Anthropic Claude API
- **ORM**: Prisma (schema ready, using mock data for demo)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Add your Anthropic API key to .env (optional - app works with mock responses)
ANTHROPIC_API_KEY=sk-ant-...

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
src/
├── app/
│   ├── (app)/           # App routes with sidebar layout
│   │   ├── dashboard/
│   │   ├── transactions/
│   │   ├── accounts/
│   │   ├── cashflow/
│   │   ├── chat/
│   │   └── settings/
│   └── api/             # API routes
├── components/
│   ├── ui/              # Base UI components
│   ├── layout/          # Layout components
│   ├── dashboard/       # Dashboard-specific components
│   ├── transactions/    # Transaction-specific components
│   ├── accounts/        # Account-specific components
│   ├── cashflow/        # Cash flow components
│   ├── chat/            # Chat interface components
│   └── settings/        # Settings components
├── lib/
│   ├── types.ts         # TypeScript types
│   ├── utils.ts         # Utility functions
│   └── mock-data.ts     # Mock data (500+ transactions)
└── prisma/
    └── schema.prisma    # Database schema
```

## Design Principles

- Clean, data-dense UI inspired by Linear, Ramp, and Mercury
- No gradients or decorative elements
- Monochromatic color palette with blue accent
- 4px/8px spacing system
- Typography hierarchy using weight and size

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/dashboard` | GET | Dashboard aggregates |
| `/api/transactions` | GET | Filtered transactions |
| `/api/transactions/categorize` | POST | Bulk categorization |
| `/api/accounts` | GET | Account list |
| `/api/cashflow` | GET | Cash flow & forecast |
| `/api/chat` | POST | AI chat messages |

## Mock Data

The application includes realistic mock data:
- 5 connected accounts (Chase, SVB, Amex, Fidelity)
- 500+ transactions over 12 months
- Mix of recurring and one-time transactions
- Anomaly detection (duplicates, price increases, unusual amounts)
- Pre-computed summaries for fast AI responses

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Claude API key for AI chat | No (mock fallback) |
| `DATABASE_URL` | PostgreSQL connection string | No (using mock data) |

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Deployment

Deploy on Vercel or any platform supporting Next.js:

```bash
npm run build
npm run start
```

For Vercel:
1. Connect your repository
2. Add environment variables
3. Deploy

## License

MIT
