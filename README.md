# GeoSatt Hub AI

Climate Risk & Crop Advisory Platform powered by satellite data and AI.

## About

GeoSatt Hub AI empowers smallholder farmers with climate-smart insights, crop recommendations, and insurance solutions. The platform leverages satellite data and artificial intelligence to analyze land, predict crop performance, and help farmers make climate-smart decisions.

## Technologies

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Supabase
- Google Earth Engine
- Mapbox GL

## Getting Started

### Prerequisites

- Node.js (v18 or higher) - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- npm or yarn

### Installation

```sh
# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:8080`

### Build for Production

```sh
# Build the application
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
src/
├── components/      # React components
│   ├── climate/    # Climate-related components
│   ├── common/     # Shared components
│   ├── layout/     # Layout components (Navbar, Footer)
│   ├── map/        # Map components
│   └── ui/         # UI components (shadcn-ui)
├── hooks/          # Custom React hooks
├── integrations/   # Third-party integrations (Supabase)
├── lib/            # Utility functions and mock data
├── pages/          # Page components
└── types/          # TypeScript type definitions
```

## Development

### Running the Development Server

```sh
npm run dev
```

The application will be available at `http://localhost:8080`

### Linting

```sh
npm run lint
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Supabase Configuration (optional - only needed if using Supabase features)
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key_here
```

**Note:** The project can run without these environment variables if Supabase features are not being used.

## License

© 2024 GeoSatt Hub AI. All rights reserved.
