**Cribrum** (Latin for _Sieve_) is a high-signal, edge-native internal tool designed to monitor Reddit for specific keywords and generate AI-assisted responses.

Built with the **TanStack** ecosystem and deployed on **Cloudflare**, it prioritizes developer velocity, zero-waste AI compute, and a seamless "Human-in-the-Loop" workflow.

---

## 🎯 The Vision

Modern social listening tools are often bloated or prohibitively expensive. **Cribrum** is a lean, personal "trap" for high-value conversations. Instead of a mindless bot, it acts as a research assistant:

1. **Sieve:** Silently filters the Reddit "firehose" for your specific interests.
2. **Distill:** Aggregates matches into a high-performance dashboard.
3. **Draft:** Generates context-aware replies using LLMs only when explicitly requested.
4. **Deploy:** Allows for manual polish and human-led posting to maintain account integrity.

---

## 🛠️ The Tech Stack

### Frontend & Orchestration

- **[TanStack Start](https://www.google.com/search?q=https://tanstack.com/router/v1/docs/guide/start/overview):** The full-stack framework powering the app, leveraging the best of TanStack Router and server-side capabilities.
- **[TanStack Query (v5)](https://tanstack.com/query/latest):** Managing server state, optimistic updates for draft generation, and caching.
- **[TanStack Table + Virtual](https://tanstack.com/table/latest):** For a lightning-fast "Review" dashboard that handles thousands of "Raw" leads with zero lag.
- **Tailwind CSS:** For a utility-first, "system-standard" UI.

### Cloudflare Infrastructure (The "Edge" Layer)

- **Cloudflare Workers:** Executing the background "Sieve" logic.
- **Cloudflare D1 (SQLite):** Storing filtered leads, metadata, and generated drafts.
- **Cloudflare Workers AI:** Running `@cf/meta/llama-3-8b-instruct` (or similar) at the edge for instant draft generation.
- **Cloudflare Workflows:** Orchestrating the ingestion pipeline and ensuring reliability.

### Data & Validation

- **Native Fetch + Zod:** No heavy Reddit wrappers. We use type-safe Zod schemas to parse Reddit’s `.json` API responses directly.

---

## 🏗️ Architecture & Workflow

### 1. The Background Sieve (Ingestion)

A scheduled Cloudflare Worker (or Workflow) hits the Reddit API every N minutes.

- **Endpoint:** `https://www.reddit.com/r/{subreddit}/new.json`
- **Logic:** It parses the JSON, looks for keyword matches in `title` and `body`, and performs an `UPSERT` into **D1**.
- **Efficiency:** It only stores matches. The "noise" is discarded in-memory.

### 2. The Review Dashboard (Review)

The **TanStack Start** UI fetches "Pending" leads from D1.

- **Virtualized List:** Skim through hundreds of matches in seconds.
- **Manual Trigger:** Clicking "✨ Draft" triggers a **TanStack Mutation** which calls a `createServerFn`.
- **AI Context:** The server function sends the Reddit post content to **Workers AI**.

### 3. The Reply Loop (Action)
- The generated draft is saved back to D1 and displayed in an editable UI.
- The user reviews, edits, and clicks "Copy to Clipboard."
- Once the reply is posted manually on Reddit, the user marks the lead as "Resolved" or deletes it from the D1 database.    

---

## 📊 Database Schema (D1)

```SQL
CREATE TABLE leads (
  id TEXT PRIMARY KEY,          -- Reddit 'name' (e.g., t3_abc123)
  subreddit TEXT NOT NULL,
  author TEXT NOT NULL,
  title TEXT,                   -- Null for comment matches
  content TEXT NOT NULL,
  permalink TEXT NOT NULL,
  status TEXT DEFAULT 'raw',    -- 'raw' | 'drafting' | 'archived'
  ai_draft TEXT,                -- The LLM generated response
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🚀 Deployment

1. **Configure Wrangler:** Bind your D1 database and AI catalog in `wrangler.toml`.
  
    ```toml
    [[d1_databases]]
    binding = "DB"
    database_name = "cribrum_db"
    database_id = "xxxx-xxxx-xxxx"
    
    [ai]
    binding = "AI"
    ```
    
1. **Environment Variables:** Set your `REDDIT_CLIENT_ID` and `REDDIT_CLIENT_SECRET` via Cloudflare Secrets.
2. **Deploy:** 
    ```bash
    npx wrangler deploy
    ```