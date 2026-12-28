Claud AI Chat Link: https://claude.ai/share/05fdeeb3-3575-43dd-9c47-606c8cef2c79

Company search Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours. FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and t
Pasted · 44 lines

Exact deliverables for the FileSure take-home project:

### 1. Build the product
- Download the CSV of ~600 fake companies: https://careers.filesure.in/public/data/companies.csv
- Create a search page that:
  - Finds companies by name, old name, or company number
  - Handles spelling mistakes (fuzzy search)
  - Shows enough info to distinguish similar companies
  - Lets users filter by state and status
  - Handles empty / wrong / very long input clearly (shows “nothing found” + suggestions)
- Design it like a real product for CAs, lawyers, and business owners (clean, usable on phone + laptop)

### 2. Put it online
- Deploy the page on any free host (Vercel, Netlify, GitHub Pages, etc.)
- The live link must open for anyone without login

### 3. Submit these 4 things by Tuesday 29 December 11:59 pm IST
Go to the “Send your work” tab on the careers site and submit:

Live link to the working search page
Public GitHub repository with all the code
Full AI chats
Every conversation you had with AI for this task (unedited)
Put them in a folder named ai-chats inside the repo as .md files
Also share the share-links if available (Claude/ChatGPT)
Video (5–10 minutes max)
Screen share + camera on
Talk through the project as if in a live interview (what you built, how it works, decisions, how you steered AI, what AI got wrong and how you fixed it)
Do not read from a script

### Assessment criteria (what they care about)
- AI steering – 35 pts  
- System architecture – 20  
- Functionality – 20  
- Presentation – 15  
- Design – 10  

Deadline is strict: 29 Dec 2026, 11:59 pm India time.

Would you like me to help you start building it (architecture, tech stack, fuzzy search approach, etc.)?

Recommended free tech stack (best for this project):

### Core Stack
| Layer          | Tool                  | Why it’s good for this project                  | Cost |
|----------------|-----------------------|--------------------------------------------------|------|
| Framework      | Vite + React 19   | Fast, modern, you already know it                | Free |
| Styling        | Tailwind CSS      | Quick, clean, mobile-first design                | Free |
| Fuzzy Search   | **Fuse.js**           | Excellent for name / old name / CIN with typos   | Free |
| Language       | TypeScript (optional) | Safer code, better DX                            | Free |
| Hosting        | Vercel            | Best free hosting for Vite apps, auto-deploy     | Free |

### Why this stack?
- Only 600 companies → you can load the entire CSV in the browser. No backend needed.
- Everything stays completely free.
- You already have experience with Vite + React + Tailwind (from your Atlas project).
- Fuse.js handles spelling mistakes very well out of the box.
- Vercel gives you a clean URL and HTTPS in 2 minutes.

### Alternative (if you want even simpler)
- Next.js (App Router) + Tailwind + Fuse.js → also free on Vercel  
  (slightly heavier than pure Vite, but still excellent)

### What I recommend you avoid for this task
- Backend (Node, Firebase, Supabase, etc.) → unnecessary for 600 records
- Paid services
- Over-engineered state management (Redux, Zustand, etc.)

---

Final suggestion:

Vite + React 19 + Tailwind CSS + Fuse.js → Deploy on Vercel

Would you like me to give you the exact project structure + starter commands so you can start right now?

see if these are okay and name this chat filesure project

I'll check the stack against the actual company list, since the data decides what the search needs.

Yes, the stack is a good choice. Vite, React, TypeScript, Tailwind and Fuse.js on Vercel are enough for 600 companies with no backend. Add Papa Parse to read the CSV. I shouldn't have said you already know these tools from Atlas; I had no basis for that.

The company list shows what the stack alone won't solve:

Near-twins: several companies share a name, such as "Manthan Logistics Private Limited" in different states. Each result should show the company number, state, status and incorporation year.
Suffixes: "Private Limited", "Pvt Ltd" and "(India)" appear in different forms. Clean these up before matching so they don't distort the ranking.
Company numbers: match these separately (exact or partial first), because many look alike and fuzzy matching could surface the wrong company.
Old names: when one matches, say so on the result ("Formerly: …"), or the user won't know why it appeared.
Typos: Fuse.js defaults aren't enough on their own. Test misspellings, swapped word order and half-typed names; if results are poor, try MiniSearch, which matches word by word.

For the architecture score, keep the search logic in its own file, separate from the UI, with a few tests. In the video, you can say that the real filesure.in, with far more companies, would need search on a server.

Deadline: tomorrow (Tuesday) at 11:59 pm. Build and deploy a basic version today, then polish, and keep a few hours tomorrow for the video. Note down each mistake the AI makes as you go, since you'll need a real example.

I can't rename the chat myself, so use the chat title menu, choose Rename and enter FileSure Project. Export this chat into ai-chats too.

Correct & Recommended Tech Stack

| Purpose              | Tool                          | Reason                                      | Cost |
|----------------------|-------------------------------|---------------------------------------------|------|
| Project setup        | Vite + React 19           | Fast, simple, perfect for static app        | Free |
| Language             | TypeScript                | Safer code, better for assessment           | Free |
| Styling              | Tailwind CSS              | Clean, responsive UI quickly                | Free |
| CSV reading          | Papa Parse                | Reliable way to parse the company CSV       | Free |
| Fuzzy Search         | **Fuse.js** (primary)         | Good enough for 600 records                 | Free |
| Alternative Search   | MiniSearch (backup)       | Better word-by-word matching if Fuse fails  | Free |
| Hosting              | Vercel                    | Free, easy, automatic deploys               | Free |

This stack is correct and sufficient. No backend is needed.

---

### How to Build the Project (Step-by-step)

#### 1. Project Setup

npm create vite@latest filesure-search -- --template react-ts
cd filesure-search
npm install
npm install papa-parse fuse.js
npm install -D tailwindcss @tailwindcss/vite

#### 2. Recommended Folder Structure

src/
├── components/
│   ├── SearchBar.tsx
│   ├── Filters.tsx
│   ├── CompanyCard.tsx
│   └── EmptyState.tsx
├── lib/
│   ├── search.ts          ← All search logic lives here
│   ├── normalize.ts       ← Clean names & suffixes
│   └── types.ts
├── data/
│   └── companies.csv
├── App.tsx
└── main.tsx

#### 3. Key Features You Must Implement

Name Normalization (normalize.ts)

Remove/normalize suffixes: Private Limited, Pvt. Ltd., Pvt Ltd, (India), etc.
This improves ranking a lot.

Search Logic (search.ts)

Prefer exact / partial match on Company Number first.
Then fuzzy search on:
Company Name
Old Name
When result comes from Old Name → show **“Formerly: …”**
Return enough fields so near-twins can be distinguished:
Company Number
State
Status
Incorporation Year

Filters

State (dropdown)
Status (dropdown)

UI States

Empty search → helpful message
No results → clear message + suggestions
Loading (while parsing CSV)
Mobile-friendly layout

Architecture (important for scoring)

Keep all search logic in lib/search.ts (not inside components)
Add a few simple tests for the search function

#### 4. Deployment

# Push to GitHub
# Then go to vercel.com → Import project → Deploy

---

### Priority Order (because deadline is tomorrow)

Today (tonight):
1. Setup project + load CSV with Papa Parse
2. Build basic search with Fuse.js
3. Show company name + number + state + status
4. Deploy a working version on Vercel

Tomorrow morning:
5. Improve name cleaning + old name handling
6. Add filters + better empty states
7. Polish design
8. Record the video
9. Export all AI chats into ai-chats/ folder

---

Would you like me to give you the complete starter code (App + search logic + normalize function) so you can start coding immediately?

check if this tech stack will contain no errors and will it be perfect for the project and tell me what are wrong and what needs to be chnaged

I'll run the setup commands for real and see what breaks.

It won't run as written: one package name is wrong. I ran the setup, and papa-parse doesn't exist on npm, so that whole install line fails and Fuse.js doesn't get installed either. With the fixes below, the empty starter project builds successfully. That doesn't guarantee your finished app will be error-free.

Use these commands:

bash
npm create vite@latest filesure-search -- --template react-ts
cd filesure-search
npm install
npm install papaparse fuse.js
npm install -D tailwindcss @tailwindcss/vite @types/papaparse vitest

Then change these:

Turn Tailwind on. In vite.config.ts, add import tailwindcss from '@tailwindcss/vite' and use plugins: [react(), tailwindcss()]. Put @import "tailwindcss"; at the top of src/index.css.
Move the CSV to public/companies.csv and load it with Papa Parse using download: true and header: true.
Add a test script in package.json: "test": "vitest run".
Don't delete "India" from names. "Chandika Textiles Private Limited" and "Chandika Textiles India Private Limited" are different companies in your list. I was wrong to group it with suffixes. Ignore punctuation and treat "Pvt Ltd" like "Private Limited", but keep "India" for ranking.
Handle very long input, for example by limiting the search box to 100 characters and making long text wrap on phones.
Remove the starter demo content and styles that Vite creates.

The plan is suitable after these changes, but test it with misspelt names, old names, near-twins, partial company numbers and nonsense input.

The papa-parse error and the "India" rule are both real AI mistakes you can show in your video. Explain how they were caught: I ran the install, and the company list has both Chandika names.

companies
61.1 kB
Correct & Recommended Tech Stack PurposeToolReasonCostProject setupVite + React 19Fast, simple, perfect for static appFreeLanguageTypeScriptSafer code, better for assessmentFreeStylingTailwind CSSClean, responsive UI quicklyFreeCSV readingP
Pasted · 510 lines

this is the flow and project code which groq gave me. check if everything is correct if not tell me what all should be chnaged step by step and tell me how to start and end the project step by step

I'll put that code into a real project with your CSV, run it, and fix what breaks.

That code isn't correct yet. I've fixed it in filesure-search.zip: its 8 search tests pass and it builds. I haven't checked how it looks in a browser or on a phone.

What was wrong

papa-parse doesn't exist; it's papaparse, plus @types/papaparse for TypeScript.
Type imports need import type with this template's settings.
"Formerly:" would never appear, because Fuse wasn't asked to report which field matched.
Choosing only a state or status showed "No companies found".
Cards removed "Limited" and "(India)" from names, which makes near-twins harder to tell apart.
Searching "logistics manthan" with Fuse put a different company first. I replaced it with MiniSearch, which matches word by word.
There was no CSV error message, input limit or tests.

Start

Install Node.js (version 22 works), then unzip the file.
Open the filesure-search folder in VS Code and open a terminal.
Run npm install, then npm run dev, and open http://localhost:5173.
Try a typo, an old name ("everline foods"), a partial number ("100137"), nonsense, and a filter on its own. Check phone width using your browser's developer tools.

Finish

Run npm test and npm run build.
Export your chats as .md into ai-chats/, including the Groq ones. FileSure asks for every AI conversation.
Create an empty public repository on GitHub, then run:
bash
git init
git add .
git commit -m "Company search"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
On vercel.com, import the repository and click Deploy. Open the live link in a private window and on your phone.
Record your 5–10 minute video with camera and screen.
Submit the live link, repository, chat share links and video in Send your work.

Before recording, read search.ts and normalize.ts until you can explain them in your own words. Also change something in the design yourself, with AI help if you like. It's good practice for the live round.

Aim to deploy tonight and submit by tomorrow evening, well before 11:59 pm.

Filesure search
ZIP