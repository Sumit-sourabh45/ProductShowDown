# Product Showdown — hyperDart Answer Card

**Product Showdown** is a side-by-side product comparator answer card for the **hyperDart SDK**. When a search query exhibits product comparison intent (e.g., *"compare iPhone 16 vs Pixel 9"* or *"OnePlus 12 vs Galaxy S24"*), the card extracts multi-product entities and renders a structured, visual, cited comparison.

---

## 🛠️ SDK Hook Integrations (All 7 Wired & Documented)

Every required hyperDart SDK hook is demonstrably implemented and actively leveraged:

| SDK Hook | Implementation Location | Purpose & Functionality |
|---|---|---|
| **`searchData.entities`** | `src/frontend/hooks/useComparisonEntities.js` | Reads `HD_COMPANY` and product entities identified by hyperDart's NLU engine to dynamically resolve the products being compared. |
| **`queryObject` / `query`** | `src/frontend/hooks/useComparisonEntities.js` | Inspects structured intent (`queryObject.products`) or falls back to robust regex NLP pattern matching on raw `searchData.query` if entities are untagged. |
| **`UIOptions.format`** | `src/frontend/NewComponent.jsx` | Dynamically switches between the full **Mainline** answer card and the compact **Sidebar** verdict card based on user/viewport layout state. |
| **`loadAiGeneratedResponse`** | `src/frontend/hooks/useAiVerdict.js` | Invokes hyperDart's asynchronous AI engine to generate concise verdict summaries, winning use cases, and score synopses, with skeleton loading & graceful fallback handling. |
| **`componentLoaded`** | `src/frontend/NewComponent.jsx` | Dispatches the lifecycle event once product entities, specs, and initial UI render passes are fully complete, signaling readiness to the hyperDart host. |
| **`switchFullScreen`** | `src/frontend/components/SidebarCard.jsx` & `NewComponent.jsx` | Empowers the user to expand from a constrained sidebar widget into the expanded mainline view (and collapse back). |
| **`setWebsearchHeader`** | `src/frontend/NewComponent.jsx` | Sets the top search header with dynamic title and provenance (*"Live verified specs & AI synthesis"*), reinforcing the answer engine's citation trail. |

---

## 🎯 Key Design & Architecture Decisions (Interview Guide)

### 1. Mainline vs. Sidebar: Context-Appropriate Density
- **Mainline View**: Designed for exploratory depth. Presents the AI verdict immediately at the top (satisfying immediate curiosity), followed by an interactive multi-dimensional radar chart, an accessible semantic spec table, and pro/con trade-offs.
- **Sidebar View**: Designed for narrow companion panels (~320–380px). Instead of forcing wide multi-column tables into an unreadable squished view, it distills comparison into a one-line verdict, comparative progress bars for top dimensions, and a clear CTA to expand to fullscreen.

### 2. Citations & Trust Model (`setWebsearchHeader`)
- Every factual claim in the table and verdict carries superscript citation markers `[1]`, `[2]` linking directly to verified tech reviews (e.g., *The Verge, Tom's Guide, GSMArena*).
- Paired with `setWebsearchHeader`, this reflects hyperDart's core philosophy: **structured, visual, and verifiably cited answers**.

### 3. Deliberate UX & Technical Tradeoffs
- **Styling Architecture (MUI vs. Tailwind)**: The hyperDart scaffold includes `@mui/material` and `@emotion`. To prevent CSS reset conflicts and eliminate redundant CSS bundle overhead under hackathon time constraints, we utilized MUI's expressive `sx` prop and semantic components. With additional time, Tailwind could be isolated under a specific prefix.
- **Resilient AI Fallback**: Because `loadAiGeneratedResponse` relies on an active parent frame in production, the custom hook includes a deterministic fallback with realistic mock benchmark scores so that offline development and local sandboxes never encounter broken states.

---

## 🚀 Running the Project

```bash
# Install dependencies (recharts installed)
npm install

# Start Vite dev server & HyperDart Sandbox
npm start
```
