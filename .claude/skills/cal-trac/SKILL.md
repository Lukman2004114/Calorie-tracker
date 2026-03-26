Cal AI - Nutrition Tracker (Claude/Anthropic Edition)

---
name: cal-ai-claude
description: >
  Build the Cal AI nutrition tracker app — a React + Vite + TypeScript + Tailwind CSS
  single-page app that lets users upload meal photos and get instant calorie and macro
  breakdowns via an n8n webhook powered by Anthropic's Claude model. Use when the user asks
  to build a food photo analyzer, nutrition tracker, meal logging app, calorie counter, or
  macro tracker with image upload using Claude as the AI backend.
  Also use when the user mentions "Cal AI" or "n8n nutrition webhook" by name.
---

Build the Cal AI nutrition tracker app according to the full specification below.
If the user provides additional instructions via arguments, incorporate them.
Follow every detail — component structure, API contract, UI design, error handling, and mock data.

A web app that analyzes food photos and provides instant nutrition information. Users upload a meal photo, and Claude AI returns calories, macros, and ingredient breakdown.

Tech Stack

- **Frontend**: React + Vite + TypeScript + Tailwind CSS
- **Backend**: N8n workflow with Anthropic Claude Chat Model (external - user provides webhook URL)
- **AI Model**: Anthropic Claude (via n8n `@n8n/n8n-nodes-langchain.lmChatAnthropic` node)
- **Styling**: Modern, clean design with gradients and smooth animations

N8n Workflow — Anthropic Claude Chat Model Setup

The n8n workflow uses the **Anthropic Chat Model** node instead of OpenAI. This node requires an **Anthropic API credential** configured in n8n.

### n8n Workflow Nodes

1. **Webhook** (`n8n-nodes-base.webhook` v2.1)
   - HTTP Method: POST
   - Path: `meal-ai`
   - Response Mode: Last Node
   - Receives the meal photo as binary data via multipart/form-data

2. **AI Agent** (`@n8n/n8n-nodes-langchain.agent` v3.1)
   - Prompt Type: Define
   - Prompt: `Analyze the dish in this image and provide a detailed nutritional breakdown, including estimated calories, macronutrients (protein, carbs, fats). Return ONLY the structured JSON, no commentary.`
   - Has Output Parser: true
   - Options: `passthroughBinaryImages: true` (passes the uploaded image to the LLM)
   - Connected to: Anthropic Chat Model (ai_languageModel), Structured Output Parser (ai_outputParser)

3. **Anthropic Chat Model** (`@n8n/n8n-nodes-langchain.lmChatAnthropic` v1.3)
   - Model: `claude-sonnet-4-20250514` (recommended for cost-effective vision analysis; use `claude-opus-4-20250514` for highest accuracy)
   - Connects to: AI Agent (ai_languageModel input)
   - **Requires**: Anthropic API credential configured in n8n (Settings > Credentials > Add Credential > Anthropic API)
   - The Anthropic Chat Model node natively supports vision/image inputs when `passthroughBinaryImages` is enabled on the AI Agent node

4. **Structured Output Parser** (`@n8n/n8n-nodes-langchain.outputParserStructured` v1.3)
   - JSON Schema Example (ensures Claude returns properly structured data):
     ```json
     {
       "output": {
         "status": "success",
         "food": [
           {
             "name": "Grilled Chicken Breast",
             "quantity": "150g",
             "calories": 240,
             "protein": 45,
             "carbs": 0,
             "fat": 5
           },
           {
             "name": "Steamed Broccoli",
             "quantity": "100g",
             "calories": 35,
             "protein": 3,
             "carbs": 7,
             "fat": 0
           }
         ],
         "total": {
           "calories": 275,
           "protein": 48,
           "carbs": 7,
           "fat": 5
         }
       }
     }
     ```
   - Connects to: AI Agent (ai_outputParser input)

### n8n Workflow Connections

```
Webhook ──main──> AI Agent ──main──> (response)
Anthropic Chat Model ──ai_languageModel──> AI Agent
Structured Output Parser ──ai_outputParser──> AI Agent
```

### n8n Workflow JSON (Import-Ready)

To import this workflow into n8n, use the following JSON:

```json
{
  "name": "Calorie tracker (Claude)",
  "nodes": [
    {
      "parameters": {
        "promptType": "define",
        "text": "Analyze the dish in this image and provide a detailed nutritional breakdown, including estimated calories, macronutrients (protein, carbs, fats). Return ONLY the structured JSON, no commentary.",
        "hasOutputParser": true,
        "options": {
          "passthroughBinaryImages": true
        }
      },
      "type": "@n8n/n8n-nodes-langchain.agent",
      "typeVersion": 3.1,
      "position": [208, 0],
      "id": "811f0544-ff9b-433a-926f-cb05ea080265",
      "name": "AI Agent"
    },
    {
      "parameters": {
        "model": {
          "__rl": true,
          "mode": "list",
          "value": "claude-sonnet-4-20250514"
        },
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.lmChatAnthropic",
      "typeVersion": 1.3,
      "position": [64, 208],
      "id": "2257eabe-095c-4258-9fd8-ac768232d05e",
      "name": "Anthropic Chat Model"
    },
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "meal-ai",
        "responseMode": "lastNode",
        "options": {}
      },
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.1,
      "position": [0, 0],
      "id": "0ece3b09-f312-46b6-b9dd-1bf87466fc96",
      "name": "Webhook"
    },
    {
      "parameters": {
        "jsonSchemaExample": "{\n  \"output\": {\n    \"status\": \"success\",\n    \"food\": [\n      {\n        \"name\": \"Grilled Chicken Breast\",\n        \"quantity\": \"150g\",\n        \"calories\": 240,\n        \"protein\": 45,\n        \"carbs\": 0,\n        \"fat\": 5\n      },\n      {\n        \"name\": \"Steamed Broccoli\",\n        \"quantity\": \"100g\",\n        \"calories\": 35,\n        \"protein\": 3,\n        \"carbs\": 7,\n        \"fat\": 0\n      }\n    ],\n    \"total\": {\n      \"calories\": 275,\n      \"protein\": 48,\n      \"carbs\": 7,\n      \"fat\": 5\n    }\n  }\n}\n"
      },
      "type": "@n8n/n8n-nodes-langchain.outputParserStructured",
      "typeVersion": 1.3,
      "position": [384, 208],
      "id": "155223c6-b529-4fe8-aecd-322560810368",
      "name": "Structured Output Parser"
    }
  ],
  "pinData": {},
  "connections": {
    "Anthropic Chat Model": {
      "ai_languageModel": [
        [
          {
            "node": "AI Agent",
            "type": "ai_languageModel",
            "index": 0
          }
        ]
      ]
    },
    "Webhook": {
      "main": [
        [
          {
            "node": "AI Agent",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "AI Agent": {
      "main": [
        []
      ]
    },
    "Structured Output Parser": {
      "ai_outputParser": [
        [
          {
            "node": "AI Agent",
            "type": "ai_outputParser",
            "index": 0
          }
        ]
      ]
    }
  },
  "active": false,
  "settings": {
    "executionOrder": "v1",
    "binaryMode": "separate"
  },
  "tags": []
}
```

### Setting Up Anthropic Credentials in n8n

1. In n8n, go to **Settings > Credentials**
2. Click **Add Credential** and search for **Anthropic API**
3. Enter your Anthropic API key
4. Save the credential
5. In the **Anthropic Chat Model** node, select the credential you just created

Project Structure

src/
├── components/
│   ├── ImageUpload.tsx      # Drag-drop & click-to-upload component
│   ├── NutritionResult.tsx  # Displays analysis results
│   ├── MacroCard.tsx        # Individual macro display (calories, protein, etc.)
│   └── FoodBreakdown.tsx    # List of detected food items
├── hooks/
│   └── useNutritionAnalysis.ts  # API call hook
├── types/
│   └── nutrition.ts         # TypeScript interfaces
├── App.tsx
├── main.tsx
└── index.css

Core Features

1. Image Upload

- Drag-and-drop zone with visual feedback
- Click to open file picker
- Image preview before analysis
- Accept: jpg, png, webp
- Max size: 10MB

2. Analysis Display

- Total calories (large, prominent)
- Macros: Protein, Carbs, Fat (in grams with visual bars)
- Food breakdown: List of detected ingredients with individual calories

API Integration

Webhook Endpoint

The app calls an N8n webhook. The URL is configurable via environment variable:

VITE_WEBHOOK_URL=https://your-n8n-instance.com/webhook/meal-ai

Request Format

// POST request with image as binary via FormData
// Content-Type: multipart/form-data (set automatically by browser)
const formData = new FormData();
formData.append('image', file, file.name);

fetch(webhookUrl, {
  method: 'POST',
  body: formData,
});
// N8n receives the binary file directly in the 'image' field

Response Format (from N8n)

interface FoodItem {
  name: string;
  quantity: string;     // e.g., "2 patties (4 oz each)", "1 cup"
  calories: number;
  protein: number;      // grams
  carbs: number;        // grams
  fat: number;          // grams
}

interface NutritionResponse {
  output: {
    status: string;     // "success" when valid
    food: FoodItem[];   // array of detected food items
    total: {
      calories: number;
      protein: number;  // grams
      carbs: number;    // grams
      fat: number;      // grams
    };
  };
}

Example Response

{
  "output": {
    "status": "success",
    "food": [
      {
        "name": "Sesame Seed Bun",
        "quantity": "1 sandwich bun",
        "calories": 150,
        "protein": 5,
        "carbs": 28,
        "fat": 2
      },
      {
        "name": "Beef Patty",
        "quantity": "2 patties (4 oz each)",
        "calories": 500,
        "protein": 44,
        "carbs": 0,
        "fat": 36
      }
    ],
    "total": {
      "calories": 650,
      "protein": 49,
      "carbs": 28,
      "fat": 38
    }
  }
}

UI Design Guidelines

Color Palette

- Primary: Green gradient (#22c55e to #16a34a) - health/nutrition theme
- Background: Dark (#0f172a to #1e293b) - modern dark mode
- Cards: Semi-transparent dark (#1e293b with opacity)
- Text: White (#ffffff) and gray (#94a3b8)
- Accents:
  - Protein: Blue (#3b82f6)
  - Carbs: Yellow (#eab308)
  - Fat: Red (#ef4444)

Layout

- Centered single-page app
- Max width: 600px
- Mobile-first responsive design
- Smooth transitions between states (upload -> loading -> results)

States

1. **Initial**: Upload zone visible, no results
2. **Image Selected**: Preview shown, "Analyze" button enabled
3. **Loading**: Spinner/pulse animation, "Analyzing your meal..." - app waits for webhook response
4. **Results**: Hide upload zone, show full nutrition breakdown
5. **Error with Fallback**: If webhook fails, show demo data WITH a yellow warning banner explaining the error (e.g., "Webhook error: Empty response from server - showing demo data")

Component Specifications

ImageUpload

- Props: `onImageSelect(file: File)`, `isLoading`
- Stores selected File object and generates base64 preview separately
- Dashed border zone (2px, rounded-2xl)
- Camera/upload icon centered (use lucide-react Camera icon)
- Text: "Drop your meal photo here" + "or click to upload"
- On hover: border color change, subtle scale
- On drag-over: background highlight, Upload icon
- When image selected: show preview, "Change Photo" and "Analyze Meal" buttons
- Passes the File object (not base64) to onImageSelect

MacroCard

- Icon + label + value layout
- Circular progress or horizontal bar showing % of daily value
- Large number display for grams

FoodBreakdown

- Expandable list of detected foods
- Each item shows: name, quantity (gray subtext), calories, mini macro indicators (P/C/F with colored dots)
- Collapsible with ChevronUp/ChevronDown toggle

NutritionResult

- Props: `data`, `onReset`, `error`, `isMockData`
- Shows error banner at top if `error && isMockData` (yellow background, AlertTriangle icon)
- Error banner shows "Demo Data" title and specific error message
- Total calories display with Flame icon (reads from `data.output.total`)
- Macro cards grid (3 columns)
- Food breakdown list (reads from `data.output.food`)
- "Analyze Another Meal" button to reset

useNutritionAnalysis Hook

Returns: `{ analyzeImage, isLoading, error, result, isMockData, reset }`

- `analyzeImage(file: File)` - sends image as FormData to webhook
- `isLoading` - true while waiting for response
- `error` - error message string or null
- `result` - NutritionResponse or null
- `isMockData` - true when showing fallback demo data
- `reset()` - clears result, error, and isMockData

App Component

- Uses useNutritionAnalysis hook
- Header with Utensils icon, "Cal AI" title, subtitle
- Main card container with rounded corners, semi-transparent background
- Conditionally renders:
  - If `result` exists: show NutritionResult with `data`, `onReset`, `error`, `isMockData`
  - Otherwise: show ImageUpload, and if `isLoading` show spinner with "Analyzing your meal..."
- Footer: "Powered by Claude AI"

Icons (from lucide-react)

- `Camera` - upload zone default icon
- `Upload` - upload zone drag-over icon
- `Flame` - total calories display
- `AlertTriangle` - error/warning banner
- `ChevronUp` / `ChevronDown` - food breakdown toggle
- `Utensils` - app header logo

CSS Requirements

In `src/index.css`, include Tailwind and a custom fade-in animation:

@import "tailwindcss";

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}

Quick Start Commands

# Create project
npm create vite@latest cal-ai -- --template react-ts
cd cal-ai

# Install dependencies
npm install tailwindcss @tailwindcss/vite lucide-react

# Configure Tailwind
# Add to vite.config.ts: import tailwindcss from '@tailwindcss/vite'
# Add tailwindcss() to plugins array

# Start dev server
npm run dev

Environment Setup

Create `.env` file:

VITE_WEBHOOK_URL=YOUR_N8N_WEBHOOK_URL_HERE

Important Notes

1. **No authentication needed** - Simple demo app
2. **Image sent as binary** - N8n webhook receives the image as binary data via multipart/form-data (field name: 'image'). Do NOT send as base64.
3. **Wait for response** - App must await the webhook response before showing results. Show loading spinner while waiting.
4. **Error visibility** - When webhook fails, show demo data BUT display a yellow warning banner explaining the error. Never silently fail.
5. **Mock data fallback** - If webhook fails, show randomized mock data with visible error message
6. **Mobile support** - Camera upload should work on mobile devices
7. **Claude vision support** - The Anthropic Chat Model in n8n natively supports image analysis via Claude's vision capabilities. The `passthroughBinaryImages` option on the AI Agent node sends the uploaded photo directly to Claude for analysis.

Error Handling & Demo Mode

The app must properly wait for the webhook response before showing results. When the webhook fails or is not configured:

1. **Wait for response**: Always await the webhook response - never show results before the request completes
2. **Show error banner**: Display a yellow warning banner at the top of results explaining what went wrong
3. **Fall back to demo data**: Show randomized mock data so the UI is still functional
4. **Error message format**: "Webhook error: [specific error] - showing demo data"

Error scenarios to handle:

- No webhook URL configured
- HTTP error status (4xx, 5xx)
- Empty response from server
- Invalid JSON response
- Response `output.status` is not "success"
- Response missing required fields (`output.total.calories` must be a number)

Sample Mock Data (for testing without N8n)

const mockResponse: NutritionResponse = {
  output: {
    status: "success",
    food: [
      { name: "Grilled Chicken Breast", quantity: "6 oz", calories: 280, protein: 35, carbs: 0, fat: 12 },
      { name: "Brown Rice", quantity: "1 cup cooked", calories: 220, protein: 5, carbs: 45, fat: 2 },
      { name: "Steamed Broccoli", quantity: "1 cup", calories: 55, protein: 4, carbs: 10, fat: 0.5 },
      { name: "Olive Oil Drizzle", quantity: "1 tbsp", calories: 95, protein: 0, carbs: 0, fat: 10.5 }
    ],
    total: {
      calories: 650,
      protein: 44,
      carbs: 55,
      fat: 25
    }
  }
};
