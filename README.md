# ai-chatbot

A Next.js chat app built to learn the Claude API (conversation history, tool use) where Claude answers questions about H&M product data. The model calls tools (`getProductByArticleId`, `searchProducts`) that query a local SQLite database built from the H&M Kaggle dataset.

Built with Next.js, TypeScript, Tailwind CSS, the Anthropic SDK, and better-sqlite3.

## Data

This project uses the **H&M Personalized Fashion Recommendations** dataset from Kaggle:

https://www.kaggle.com/competitions/h-and-m-personalized-fashion-recommendations/data

**The data is not included in this repository.** The competition rules prohibit redistributing the Competition Data to non-participants, so `articles.csv` and `products_db.db` are git-ignored.

To get the data yourself:

1. Create a Kaggle account and accept the competition rules on the page above.
2. Download `articles.csv` and place it in the project root.

## Setup

Requires Node.js 23+ (developed on Node 24, which runs TypeScript directly) and pnpm.

```bash
pnpm install
```

Create `.env.local` in the project root:

```
ANTHROPIC_API_KEY=your-key-here
```

Build the SQLite database from the CSV (run from the project root):

```bash
node import_data.ts
```

Start the dev server:

```bash
pnpm dev
```

## Project structure

```
src/app/
├── actions/actionSendMessage.ts   # server action bridging the UI and the controller
├── domain/types.ts                # shared domain types (Product, Conversation)
├── infra/
│   ├── claude.ts                  # Claude controller: message loop, tool dispatch, history
│   ├── history.ts                 # per-conversation message history
│   ├── productRepository.ts       # SQLite queries (by article_id, filtered search)
│   ├── tools.ts                   # tool registry: schemas bound to repository methods
│   └── tool_schemas.ts            # JSON tool schemas for the Claude API
└── page.tsx                       # chat UI
import_data.ts                     # CSV -> SQLite import script
```

## Known limitations

- **Conversation history resets between messages.** `actionSendMessage` creates a new controller (and therefore a new history) on every call, so each message starts a fresh conversation. Fixing this means sharing one controller across calls, e.g. a module-level singleton.
- **`import_data.ts` imports a subset of the data.** It stops early at a hardcoded `article_id` and its transaction wrapper doesn't actually group the inserts (the `rl.on('line')` callbacks run after the transaction closes), so the import is slower than it should be.