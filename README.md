# React Tailwind Template

A modern React template built with TypeScript, Tailwind CSS, and Web3 integration. This template provides a solid foundation for building responsive web applications with built-in support for blockchain interactions, internationalization, and a comprehensive UI component library.

## ✨ Features

- **React 19** with TypeScript and the React Compiler (native Oxc transform, no manual memoization)
- **Tailwind CSS 4** for styling
- **Vite 8** (Rolldown) with Vite DevTools
- **Web3 Integration** with Reown AppKit, viem and `@repo/web3` (awaitable wallet sessions and transaction flows)
- **Multi-chain Support** (Bitcoin, Solana, Ethereum)
- **UI Components**: shadcn on Base UI (`Ui*` components)
- **Internationalization** (i18n) with react-i18next
- **State Management** with Zustand
- **Form Handling** with React Hook Form + Zod validation
- **Routing** with TanStack Router (code-based route tree)
- **Charts** with Recharts
- **Code Quality** tools (type-aware oxlint, oxfmt, TypeScript 7)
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
analyze                 # Build, then open the Vite DevTools build analysis (chunks, packages, duplicates) at localhost:9999
```

Package tests: `bun run --cwd packages/logger test`, `bun run --cwd packages/web3 test`.

## 🏗️ Project Structure

```
apps/
└── web/                # Vite + React app
    ├── public/
    └── src/
        ├── common/         # Shared product components (ErrorFallback, TransactionFlowDialog)
        ├── contexts/       # React contexts (Theme)
        ├── contracts/      # EVM ABIs as `as const` modules (typed by viem)
        ├── core/           # App infrastructure
        │   ├── logging.ts      # root logger + transports
        │   ├── errors/         # reportError, showError, global listeners
        │   ├── event-bus.ts    # toast/event emitter
        │   └── web3/           # wallets + transaction flow; AppKit setup loads lazily (appkit.ts)
        ├── helpers/        # Pure formatters
        ├── hooks/          # Shared React hooks
        ├── localization/   # i18n configuration and translations
        ├── routes/         # TanStack Router tree (__root, router, app/, auth/)
        ├── store/          # Zustand stores
        ├── theme/          # Global styles and theme utilities
        └── ui/             # Ui* design primitives (shadcn + Base UI)
packages/
├── logger/             # @repo/logger: platform-neutral logging facade + console transport
└── web3/src/          # @repo/web3
    ├── index.ts            # public core: wallet + connector contract, AppKit connector, flows, errors
    ├── store.ts            # snapshot store shared by wallet, connectors, flows, react
    ├── wallet/             # connector contract + multi-connector wallet (default + exceptions)
    ├── appkit/             # AppKit connector: modal connect on a deferred promise
    ├── flows/transaction/  # awaitable step-by-step transaction flow
    ├── chains/             # @repo/web3/{evm,solana,bitcoin}
    │   └── <chain>/            # signer contract, chain logic, connectors/ (appkit, exceptions)
    └── react/              # @repo/web3/react: useSnapshot
```

## 🌐 Environment Variables

Create `apps/web/.env.local` based on `apps/web/.env.example`. `vite.config.ts` validates them with the schema in `src/env.ts` before dev or build starts:

```bash
VITE_API_URL=           # Backend API URL, optional
VITE_APP_NAME=          # Application name, required
VITE_APP_URL=           # Public origin, e.g. https://app.example.com, required
VITE_REOWN_PROJECT_ID=  # Reown (WalletConnect) project ID from https://dashboard.reown.com, required
```

## 🎨 UI Components

The template includes a comprehensive set of shadcn components built on top of Base UI:

- **Layout**: Sidebar, Breadcrumb, Separator
- **Forms**: Input, Label, Select, Checkbox, Toggle
- **Navigation**: Dropdown Menu, Tabs
- **Feedback**: Toast, Tooltip, Badge
- **Data Display**: Table, Avatar, Card, Chart
- **Overlays**: Dialog, Drawer, Sheet
- **Interactive**: Button, Collapsible

## 🔗 Web3 Integration

Wallets connect through one Reown AppKit instance (`apps/web/src/core/web3/appkit.ts`) with EVM (wagmi adapter + viem), Solana and Bitcoin adapters. `@repo/web3` wraps it in framework-free, awaitable APIs. AppKit and its adapters load through a dynamic import right after first paint (≈1.9 MB off the initial JS); connectors report `initializing` until it is ready.

Each chain separates **what the chain does** from **how a wallet is connected**:

- the chain wallet (`createEvmWallet`, …) owns chain logic: RPC, sending, receipts/confirmations, typed failures;
- a **connector** supplies the account and the chain's signer contract (`EvmSigner`, `SolanaSigner`, `BitcoinSigner`);
- a chain wallet takes a list of connectors: the first is the default, the rest are exceptions picked with `connect(id)`. One connector is active at a time.

```ts
createEvmWallet({
  networks,
  connectors: [
    createAppKitEvmConnector({ appKit, wagmiConfig }), // default: AppKit modal
    createPrivateKeyEvmConnector({ privateKey, chains: [foundry] }), // exception: local node / e2e
  ],
})
await evmWallet.connect() // default connector
await evmWallet.connect('private-key') // exception; the previous one disconnects
```

A new exception is one `WalletConnector<Signer>` in `chains/<chain>/connectors/`; chain logic stays untouched.

| Import               | What it gives                                                                                                                                                                          |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@repo/web3`         | `createWallet`, `createAppKitConnector`, `createTransactionFlow`, contract types, typed errors (`WalletModalClosedError`, `UnknownConnectorError`, `TransactionFlowCancelledError`, …) |
| `@repo/web3/evm`     | `createEvmWallet`, `createAppKitEvmConnector`, `createPrivateKeyEvmConnector`, `sendTransaction` → successful receipt, `isEvmUserRejection`                                            |
| `@repo/web3/solana`  | `createSolanaWallet`, `createAppKitSolanaConnector`: `@solana/kit` RPC, `sendTransaction` → confirmed signature                                                                        |
| `@repo/web3/bitcoin` | `createBitcoinWallet`, `createAppKitBitcoinConnector`: `signMessage`, `sendTransfer`, `signPSBT`                                                                                       |
| `@repo/web3/react`   | `useSnapshot(store)` for any wallet or flow                                                                                                                                            |

Every operation is a promise the caller awaits; the UI only renders state:

```ts
await evmWallet.connect() // opens the modal; rejects with WalletModalClosedError
await transactionFlow.submit([
  { title: translate('Approve'), autoStart: true, run: () => approve() },
  { title: translate('Deposit'), run: () => deposit() },
]) // TransactionFlowDialog renders the steps; resolves after the last one
```

Contract ABIs live in `apps/web/src/contracts/` as `as const` arrays; viem infers argument and return types from them, no codegen.

`viem` is pinned to `2.57.16`: newer releases changed the chain `prepareTransactionRequest` types that Reown AppKit 2.0.0's bundled Solana/Bitcoin network types were built against. Lift the pin once AppKit ships a release built against current viem.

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

- **oxlint** for linting (`oxlint.config.ts`), type-aware through `oxlint-tsgolint` (floating promises, unsafe stringification, unbound methods, …)
- **oxfmt** for formatting and import sorting of code, JSON, Markdown and HTML (`.oxfmtrc.json`)
- **TypeScript** for type safety
- **Lefthook** for git hooks

Vite DevTools are available in dev behind `Shift` + `Alt` + `D`.

### Browser Support

Chrome/Edge 119+, Firefox 121+, Safari 17.4+ (iOS 17.4+), set as `build.target` in `apps/web/vite.config.ts`. The floor comes from `Promise.withResolvers`, used by `@repo/web3` and dependencies (emittery); a syntax target cannot lower runtime APIs, so raise the target before relying on newer ones (`Promise.try`, iterator helpers, …).

### Adding Libraries

Dependencies are installed when the first import needs them, not ahead of time. When the need comes up, reach for these first:

| Need                                       | Use                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------- |
| Animations beyond `tw-animate-css` classes | `motion`                                                                  |
| Carousels                                  | `embla-carousel-react` (shadcn Carousel builds on it)                     |
| Drag, pinch and swipe gestures             | `@use-gesture/react`                                                      |
| Component variants                         | `class-variance-authority` (shadcn convention; no second variant library) |
| Utilities                                  | `es-toolkit` (never lodash)                                               |
| Generic hooks                              | write them in `src/hooks/` on top of `es-toolkit`                         |
| Hashing, encoding, units                   | viem utils (`keccak256`, `sha256`, `formatUnits`, …)                      |
| HTTP client                                | decided together with the API layer; start from `fetch`                   |

### Commit Hooks

Pre-commit hooks automatically run:

- Linting
- Type checking
- Formatting

## 📋 Customization Checklist

Before deploying your application, customize the following elements to match your project:

### 🏷️ Metadata & SEO

- [ ] **HTML Meta Tags** (`index.html`): static on purpose, link-preview crawlers do not run JavaScript
  - [ ] Update `description` and `og:description`
  - [ ] Add structured data (JSON-LD) if applicable

- [ ] **Environment Variables** (`.env`)
  - [ ] Set `VITE_APP_NAME` to your application name (`<title>`, Open Graph, wallet metadata)
  - [ ] Set `VITE_APP_URL` to the public origin (absolute Open Graph URLs)
  - [ ] Set `VITE_API_URL` to your backend API
  - [ ] Set `VITE_REOWN_PROJECT_ID` to your own Reown project
  - [ ] Add any additional environment variables

### 🎨 Branding & Visual Identity

- [ ] **Favicons & Icons**
  - [ ] Replace `public/branding/icon.svg`: the square mark, master for every raster icon below
  - [ ] Replace `public/favicon.ico` (16x16, 32x32, 48x48; stays at the root, where browsers and crawlers request it)
  - [ ] Replace `public/branding/apple-touch-icon.png` (180x180, opaque background)
  - [ ] Replace `public/branding/android-chrome-192x192.png` and `android-chrome-512x512.png` (transparent)
  - [ ] Replace `public/branding/icon-maskable-512x512.png` (opaque, mark inside the central 80% safe zone)
  - [ ] Replace `public/branding/logo.svg` with your logo
  - [ ] Replace `public/branding/og-image.png` with your Open Graph image (1200x630 PNG)

- [ ] **Progressive Web App** (`public/site.webmanifest`)
  - [ ] Update `name`, `short_name` (≤ 12 characters) and `description`
  - [ ] Update icon paths if moved
  - [ ] Update `theme_color` to match your brand
  - [ ] Update `background_color`
  - [ ] Verify `display` mode preference

### 🖼️ Images & Assets

- [ ] **Open Graph**
  - [ ] Check previews with the Facebook Sharing Debugger and the X post composer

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
