# Movie Match

Movie Match is a modern, responsive web application for discovering and exploring movies. Designed with a focus on an immersive, high-quality user experience, it allows users to search for movies, view comprehensive details, and curate their favorite selections.

## ✨ Features

- **Home Feed**: Browse popular and trending movies in a sleek interface.
- **Search Functionality**: Quickly find movies using the integrated search.
- **Immersive Details**: View in-depth information about a movie, including synopsis, cast, and high-quality background imagery in a full-screen layout.
- **Interactive Carousels**: Smoothly navigate through movie lists using horizontal scroll carousels with intuitive controls.
- **Favorites**: Save and manage your favorite movies for quick access later.
- **Responsive Design**: Fully optimized for desktops, tablets, and mobile devices.

## 🛠️ Technology Stack

This project is built using modern web development tools and frameworks:

- **Frontend Framework**: [React](https://react.dev/) (v18)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) (built on Radix UI)
- **Routing**: [React Router](https://reactrouter.com/)
- **State Management & Data Fetching**: [React Query](https://tanstack.com/query/latest)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Backend/Database**: [Supabase](https://supabase.com/)

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd movie-match-main
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env` file in the root directory and add the necessary environment variables for Supabase integration:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:8080` (or another port depending on Vite's allocation).

### Scripts

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the application for production.
- `npm run lint`: Lints the codebase using ESLint.
- `npm run preview`: Previews the production build locally.
- `npm run test`: Runs tests using Vitest.

## 📂 Project Structure

```text
src/
├── assets/        # Static assets (images, icons, etc.)
├── components/    # Reusable UI components
├── hooks/         # Custom React hooks
├── integrations/  # Third-party service integrations (e.g., Supabase)
├── lib/           # Utility functions and library configurations
├── pages/         # Application pages/routes (Index, MovieDetails, Search, Favorites)
├── index.css      # Global styles and Tailwind configuration
└── main.tsx       # Application entry point
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any bugs, feature requests, or improvements.

## 📜 License

This project is licensed under the MIT License.
