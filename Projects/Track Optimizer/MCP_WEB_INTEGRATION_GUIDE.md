# MCP Web Integration Guide
## Integrate MCP Server with Activity Tracker using Vercel AI SDK

This guide walks you through integrating your MCP server with the activity-tracker Next.js app using the Vercel AI SDK for LLM functionality and tool calling.

---

## Overview

**Goal**: Create an AI chat interface in activity-tracker that can query user's activity data via MCP tools.

**Stack**:
- **Frontend**: Next.js (activity-tracker)
- **AI SDK**: Vercel AI SDK (`ai` package)
- **MCP Server**: Cloudflare Worker (mcp-activity-tracker)
- **LLM**: OpenAI/Claude/Gemini (your choice)

**Architecture**:
```
User → Chat UI → Next.js API Route → AI SDK → LLM
                      ↓
                 MCP Tools (as AI SDK tools)
                      ↓
                 MCP Server (Cloudflare Worker)
                      ↓
                 Neon Database
```

---

## Prerequisites

- [ ] MCP server deployed and running (`pnpm dev` in mcp-activity-tracker)
- [ ] Activity-tracker app running (`pnpm dev`)
- [ ] OpenAI API key (or your preferred LLM provider)
- [ ] Basic understanding of Next.js App Router

---

## Step 1: Install Vercel AI SDK

### 1.1 Install Dependencies

```bash
cd activity-tracker
pnpm add ai @ai-sdk/openai zod
```

**Packages**:
- `ai` - Vercel AI SDK core
- `@ai-sdk/openai` - OpenAI provider (or use `@ai-sdk/anthropic`, `@ai-sdk/google`)
- `zod` - Schema validation (already installed, but ensure it's there)

### 1.2 Add Environment Variables

Edit `activity-tracker/.env.local`:

```env
# OpenAI API Key
OPENAI_API_KEY=sk-...

# MCP Server URL (local dev)
MCP_SERVER_URL=http://localhost:8787

# MCP Server URL (production - after deploying to Cloudflare)
# MCP_SERVER_URL=https://your-worker.workers.dev
```

---

## Step 2: Create MCP Client Service

### 2.1 Create MCP Client

Create `activity-tracker/src/lib/mcp-client.ts`:

```typescript
/**
 * MCP Client for calling the MCP server tools
 */

const MCP_SERVER_URL = process.env.MCP_SERVER_URL || 'http://localhost:8787'

export interface MCPToolParams {
  days?: number
  limit?: number
}

export interface MCPResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

/**
 * Call an MCP tool
 * Forwards the user's session cookie for authentication
 */
export async function callMCPTool<T = unknown>(
  toolName: string,
  params: MCPToolParams,
  sessionCookie: string
): Promise<MCPResponse<T>> {
  try {
    const response = await fetch(`${MCP_SERVER_URL}/mcp/tools/${toolName}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: sessionCookie,
      },
      body: JSON.stringify(params),
    })

    if (!response.ok) {
      const error = await response.json()
      return {
        success: false,
        error: error.error || `HTTP ${response.status}`,
      }
    }

    return await response.json()
  } catch (error) {
    console.error('MCP tool call error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * List available MCP tools
 */
export async function listMCPTools() {
  try {
    const response = await fetch(`${MCP_SERVER_URL}/mcp/tools`)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    console.error('Failed to list MCP tools:', error)
    return { success: false, tools: [] }
  }
}
```

---

## Step 3: Create AI SDK Server Action/API Route

### 3.1 Create AI Chat API Route

Create `activity-tracker/src/app/api/chat/route.ts`:

```typescript
import { openai } from '@ai-sdk/openai'
import { streamText, tool } from 'ai'
import { z } from 'zod'
import { auth } from '@/lib/auth/auth'
import { callMCPTool } from '@/lib/mcp-client'

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

export async function POST(req: Request) {
  // 1. Authenticate the user
  const session = await auth.api.getSession({ headers: req.headers })
  
  if (!session?.user) {
    return new Response('Unauthorized', { status: 401 })
  }

  // 2. Get session cookie to forward to MCP server
  const cookieHeader = req.headers.get('Cookie') || ''

  // 3. Parse request body
  const { messages } = await req.json()

  // 4. Define AI SDK tools that call MCP tools
  const result = streamText({
    model: openai('gpt-4-turbo'),
    messages,
    tools: {
      get_activity_summary: tool({
        description: 'Get a comprehensive summary of productivity activities for a specified time period. Returns total activities, active days, duration statistics, process breakdown, and daily activity patterns.',
        parameters: z.object({
          days: z.number().optional().default(7).describe('Number of days to look back (default: 7)'),
        }),
        execute: async ({ days }) => {
          const result = await callMCPTool(
            'get_activity_summary',
            { days },
            cookieHeader
          )
          
          if (!result.success) {
            throw new Error(result.error || 'Failed to get activity summary')
          }
          
          return result.data
        },
      }),

      get_recent_activities: tool({
        description: 'Get the most recent activity logs with details like process name, timestamps, duration, and system metrics. Useful for understanding recent work patterns.',
        parameters: z.object({
          limit: z.number().optional().default(10).describe('Maximum number of activities to return (default: 10, max: 100)'),
        }),
        execute: async ({ limit }) => {
          const result = await callMCPTool(
            'get_recent_activities',
            { limit },
            cookieHeader
          )
          
          if (!result.success) {
            throw new Error(result.error || 'Failed to get recent activities')
          }
          
          return result.data
        },
      }),

      get_daily_breakdown: tool({
        description: 'Get a day-by-day breakdown of activities, including activity counts, durations, unique processes, and engagement metrics. Perfect for visualizing productivity trends over time.',
        parameters: z.object({
          days: z.number().optional().default(30).describe('Number of days to include in breakdown (default: 30)'),
        }),
        execute: async ({ days }) => {
          const result = await callMCPTool(
            'get_daily_breakdown',
            { days },
            cookieHeader
          )
          
          if (!result.success) {
            throw new Error(result.error || 'Failed to get daily breakdown')
          }
          
          return result.data
        },
      }),

      get_process_stats: tool({
        description: 'Get detailed statistics about processes/applications used, including usage counts, duration stats (total, avg, min, max), and system resource usage (CPU, memory). Helps identify which applications consume most time and resources.',
        parameters: z.object({
          days: z.number().optional().default(7).describe('Number of days to analyze (default: 7)'),
          limit: z.number().optional().default(20).describe('Maximum number of processes to return (default: 20)'),
        }),
        execute: async ({ days, limit }) => {
          const result = await callMCPTool(
            'get_process_stats',
            { days, limit },
            cookieHeader
          )
          
          if (!result.success) {
            throw new Error(result.error || 'Failed to get process stats')
          }
          
          return result.data
        },
      }),
    },
  })

  return result.toDataStreamResponse()
}
```

---

## Step 4: Create Chat UI Component

### 4.1 Create Chat Component

Create `activity-tracker/src/components/ai-chat.tsx`:

```typescript
'use client'

import { useChat } from 'ai/react'
import { useState } from 'react'

export function AIChat() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
  })

  return (
    <div className="flex flex-col h-[600px] border rounded-lg">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-muted-foreground py-8">
            <p className="text-lg font-medium">Ask me about your productivity!</p>
            <p className="text-sm mt-2">
              Try: "What were my most used apps this week?" or "Show me my activity summary"
            </p>
          </div>
        )}
        
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted'
              }`}
            >
              <div className="whitespace-pre-wrap">{message.content}</div>
              
              {/* Show tool invocations */}
              {message.toolInvocations?.map((tool) => (
                <div key={tool.toolCallId} className="mt-2 text-xs opacity-70">
                  🔧 Using: {tool.toolName}
                  {tool.state === 'result' && ' ✓'}
                </div>
              ))}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted rounded-lg px-4 py-2">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t">
        <div className="flex space-x-2">
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Ask about your productivity..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  )
}
```

---

## Step 5: Create Chat Page

### 5.1 Add Chat Page

Create `activity-tracker/src/app/(app)/chat/page.tsx`:

```typescript
import { AIChat } from '@/components/ai-chat'

export default function ChatPage() {
  return (
    <div className="container mx-auto py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">AI Productivity Assistant</h1>
        <p className="text-muted-foreground mb-6">
          Ask questions about your productivity data and get insights powered by AI.
        </p>
        
        <AIChat />
      </div>
    </div>
  )
}
```

---

## Step 6: Add Navigation Link

### 6.1 Update Navigation

Add link to chat page in your navigation component:

```typescript
// In your navigation/sidebar component
<Link href="/chat">
  <span>AI Chat</span>
</Link>
```

---

## Step 7: Deploy MCP Server to Cloudflare

### 7.1 Deploy MCP Worker

```bash
cd mcp-activity-tracker

# Set secrets
pnpm wrangler secret put DATABASE_URL
pnpm wrangler secret put BETTER_AUTH_SECRET
pnpm wrangler secret put BETTER_AUTH_URL

# Deploy
pnpm deploy
```

### 7.2 Update Environment Variable

After deployment, update `activity-tracker/.env.local`:

```env
MCP_SERVER_URL=https://your-worker.workers.dev
```

---

## Step 8: Testing

### 8.1 Test Locally

1. Start MCP server: `cd mcp-activity-tracker && pnpm dev`
2. Start activity-tracker: `cd activity-tracker && pnpm dev`
3. Sign in to activity-tracker
4. Navigate to `/chat`
5. Try queries:
   - "What were my most used apps this week?"
   - "Show me my productivity summary for the last 7 days"
   - "How many activities did I have yesterday?"
   - "What processes consumed the most time?"

### 8.2 Test Tool Calling

The AI should automatically call the MCP tools when needed. You'll see:
- Tool names appear below messages (🔧 Using: get_activity_summary)
- Structured data returned from tools
- AI synthesizing the data into natural language

---

## Step 9: Customization Options

### 9.1 Switch LLM Provider

**Use Claude instead of OpenAI:**

```bash
pnpm add @ai-sdk/anthropic
```

```typescript
import { anthropic } from '@ai-sdk/anthropic'

// In route.ts
const result = streamText({
  model: anthropic('claude-3-5-sonnet-20241022'),
  // ...
})
```

**Use Google Gemini:**

```bash
pnpm add @ai-sdk/google
```

```typescript
import { google } from '@ai-sdk/google'

const result = streamText({
  model: google('gemini-1.5-pro'),
  // ...
})
```

### 9.2 Add System Prompt

```typescript
const result = streamText({
  model: openai('gpt-4-turbo'),
  system: `You are a productivity assistant helping users understand their work patterns.
  
When analyzing data:
- Be concise but informative
- Highlight interesting patterns
- Suggest actionable improvements
- Use friendly, encouraging tone

The user's activity data comes from their computer usage tracking.`,
  messages,
  tools,
})
```

### 9.3 Add Conversation History

Store messages in database or localStorage for persistent chat history.

---

## Step 10: Advanced Features (Optional)

### 10.1 Add Suggested Prompts

```typescript
const suggestedPrompts = [
  "What were my most productive days this week?",
  "Show me my focus time trends",
  "Which apps am I using the most?",
  "How does today compare to my average?",
]
```

### 10.2 Add Chart Generation

Use Recharts to visualize data returned from MCP tools:

```typescript
import { LineChart, Line, XAxis, YAxis } from 'recharts'

// When tool returns daily breakdown, render chart
{tool.result && tool.toolName === 'get_daily_breakdown' && (
  <LineChart width={500} height={300} data={tool.result.data}>
    <XAxis dataKey="date" />
    <YAxis />
    <Line type="monotone" dataKey="activityCount" stroke="#8884d8" />
  </LineChart>
)}
```

### 10.3 Add Rate Limiting

Implement rate limiting in the API route to prevent abuse:

```typescript
import { ratelimit } from '@/lib/ratelimit'

// Check rate limit
const { success } = await ratelimit.limit(session.user.id)
if (!success) {
  return new Response('Too many requests', { status: 429 })
}
```

---

## Troubleshooting

### Issue: "Unauthorized" error

**Solution**: Ensure:
1. User is signed in to activity-tracker
2. Session cookie is being forwarded correctly
3. MCP server `BETTER_AUTH_URL` points to activity-tracker
4. `BETTER_AUTH_SECRET` matches between apps

### Issue: MCP tools not being called

**Solution**:
1. Check tool descriptions are clear
2. Verify tool parameters match MCP server expectations
3. Test MCP endpoints directly with curl first
4. Check browser console for errors

### Issue: Slow responses

**Solution**:
1. Deploy MCP server to Cloudflare (not localhost)
2. Use streaming responses (already configured)
3. Optimize database queries in MCP server
4. Add caching layer

---

## Next Steps

- [ ] Add authentication state checks
- [ ] Implement chat history persistence
- [ ] Add data visualization for tool responses
- [ ] Create preset queries/prompts
- [ ] Add user feedback mechanism
- [ ] Monitor LLM costs and usage

---

## Resources

- [AI SDK Documentation](https://ai-sdk.dev/)
- [AI SDK Tool Calling](https://ai-sdk.dev/docs/ai-sdk-core/tools-and-tool-calling)
- [Vercel AI SDK Examples](https://github.com/vercel/ai/tree/main/examples)
- [MCP Server README](./mcp-activity-tracker/README.md)

---

**Good luck building! 🚀**
