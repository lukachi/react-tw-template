# React Tailwind Template

A modern React template built with TypeScript, Tailwind CSS, and Web3 integration. This template provides a solid foundation for building responsive web applications with built-in support for blockchain interactions, internationalization, and a comprehensive UI component library.

## ✨ Features

- **React 19** with TypeScript
- **Tailwind CSS 4** for styling
- **Vite** for fast development and building
- **Web3 Integration** with Wagmi and Reown AppKit
- **Multi-chain Support** (Bitcoin, Solana, Ethereum)
- **UI Components** based on Radix UI
- **Internationalization** (i18n) with react-i18next
- **State Management** with Zustand
- **Form Handling** with React Hook Form + Zod validation
- **Routing** with TanStack Router (code-based route tree)
- **Charts** with Recharts
- **Code Quality** tools (oxlint, oxfmt, TypeScript 7)
- **Git Hooks** with Lefthook
- **Docker** support

## 🚀 Quick Start

### Prerequisites

- Bun 1.4.4+

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd react-tw-template
```

2. Install dependencies
```bash
bun install
```

3. Copy environment variables
```bash
cp apps/web/.env.example apps/web/.env.local
```

4. Start development server
```bash
bun start
```

The application will be available at `http://localhost:5173`

## 📜 Available Scripts

Run from the repo root:
```bash
bun start           # Start the web app dev server
bun run build       # Build the web app for production
bun run lint        # oxlint + i18n locale check
bun run lint:fix    # oxlint with autofix
bun run format      # Check formatting (oxfmt)
bun run format:fix  # Fix formatting (oxfmt)
bun run typecheck   # Type-check every workspace
```

App-only scripts (`bun run --filter @repo/web <script>`):
```bash
preview                 # Preview production build locally
analyze                 # Build with bundle analyzer
generate:ethers-types   # Generate TypeScript types from ABI files
```

## 🏗️ Project Structure

```
apps/
└── web/                # Vite + React app
    ├── abis/           # Contract ABIs for typechain
    ├── public/
    └── src/
        ├── common/         # Shared product components (e.g. ErrorFallback)
        ├── contexts/       # React contexts (Theme, Web3)
        ├── core/           # App infrastructure
        │   ├── logging.ts      # root logger + transports
        │   ├── errors/         # reportError, showError, global listeners
        │   └── event-bus.ts    # toast/event emitter
        ├── helpers/        # Pure formatters
        ├── hooks/          # Shared React hooks
        ├── localization/   # i18n configuration and translations
        ├── routes/         # TanStack Router tree (__root, router, app/, auth/)
        ├── store/          # Zustand stores
        ├── theme/          # Global styles and theme utilities
        └── ui/             # Ui* design primitives (shadcn + Base UI)
packages/
└── logger/             # @repo/logger: platform-neutral logging facade + console transport
```

## 🌐 Environment Variables

Create `apps/web/.env.local` based on `apps/web/.env.example`:

```bash
VITE_API_URL=       # Backend API URL
VITE_APP_NAME=      # Application name
```

## 🎨 UI Components

The template includes a comprehensive set of UI components built on top of Radix UI:

- **Layout**: Sidebar, Breadcrumb, Separator
- **Forms**: Input, Label, Select, Checkbox, Toggle
- **Navigation**: Dropdown Menu, Tabs
- **Feedback**: Toast, Tooltip, Badge
- **Data Display**: Table, Avatar, Card, Chart
- **Overlays**: Dialog, Drawer, Sheet
- **Interactive**: Button, Collapsible

## 🔗 Web3 Integration

The template comes with pre-configured Web3 support:

- **Wagmi** for Ethereum interactions
- **Reown AppKit** for wallet connections
- **Multi-chain support** (Bitcoin, Solana, Ethereum)
- **Smart contract types** generation from ABI files

Place your smart contract ABI files in `apps/web/abis/` and run `bun run --filter @repo/web generate:ethers-types` to generate TypeScript types.

## 🌍 Internationalization

The app uses i18next with a flat **source-text catalog**: the English copy is the key.

- Catalogs live in `apps/web/src/localization/resources/` (`en.json` is the source of truth for key types)
- In components: `const { translate } = useTranslate()` → `translate('Remove file')`; outside React: `translate` from `@/localization/utils`
- Keep whole sentences together: interpolation `translate('Max. size per file: {{size}}', { size })`, inline markup via `<Trans i18nKey='… <a>Sign up</a>' components={{ a: <a /> }} />`
- `bun run lint` validates catalogs (sorted keys, message syntax, cross-locale parity); `bun run lint:fix` sorts them

## 🐳 Docker Support

Build and run with Docker:

```bash
# Build image
docker build --no-cache --progress=plain -t react-tw-template .

# Run container
docker run -p 3000:80 react-tw-template
```

## 📋 Development Guidelines

### Code Quality

The project uses several tools to maintain code quality:

- **oxlint** for linting (`oxlint.config.ts`)
- **oxfmt** for formatting and import sorting (`.oxfmtrc.json`)
- **TypeScript** for type safety
- **Lefthook** for git hooks

### Commit Hooks

Pre-commit hooks automatically run:
- Linting
- Type checking
- Formatting

## 📋 Customization Checklist

Before deploying your application, customize the following elements to match your project:

### 🏷️ Metadata & SEO

- [ ] **App Metadata** (`src/App.tsx`)

- [ ] **HTML Meta Tags** (`index.html`)
  - [ ] Update `<title>` tag
  - [ ] Add structured data (JSON-LD) if applicable

- [ ] **Environment Variables** (`.env`)
  - [ ] Set `VITE_APP_NAME` to your application name
  - [ ] Set `VITE_API_URL` to your backend API
  - [ ] Add any additional environment variables

### 🎨 Branding & Visual Identity

- [ ] **Favicons & Icons** (`public/branding/`)
  - [ ] Replace `favicon.ico` (16x16, 32x32, 48x48)
  - [ ] Replace `favicon-16x16.png`
  - [ ] Replace `favicon-32x32.png`
  - [ ] Replace `apple-touch-icon.png` (180x180)
  - [ ] Replace `android-chrome-192x192.png`
  - [ ] Replace `android-chrome-512x512.png`
  - [ ] Replace `logo.svg` with your logo
  - [ ] Replace `og-img.svg` with your Open Graph image (1200x630)

- [ ] **Progressive Web App** (`public/site.webmanifest`)
  - [ ] Update `name` field
  - [ ] Update `short_name` field
  - [ ] Update icon paths if moved
  - [ ] Update `theme_color` to match your brand
  - [ ] Update `background_color`
  - [ ] Verify `display` mode preference

- [ ] **Browser Configuration** (`public/browserconfig.xml`)
  - [ ] Update `TileColor` for Windows tiles
  - [ ] Update tile image path if needed

### 🖼️ Images & Assets

- [ ] **Open Graph Image**
  - [ ] Create 1200x630px image for social sharing
  - [ ] Update path in metadata and place in `public/branding/`
  - [ ] Test with Facebook Sharing Debugger and Twitter Card Validator

- [ ] **App Icons & Logos**
  - [ ] Update main logo in navigation/header
  - [ ] Update any brand imagery throughout the app
  - [ ] Ensure all icons are SVG or high-resolution PNG

### 🌐 Domain & Hosting

- [ ] **Domain Configuration**
  - [ ] Update all hardcoded URLs to your domain

- [ ] **SEO Configuration**
  - [ ] Submit sitemap to Google Search Console
  - [ ] Submit sitemap to Bing Webmaster Tools
  - [ ] Set up Google Analytics or alternative
  - [ ] Configure robots.txt
  - [ ] Set up error pages (404, 500)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.
