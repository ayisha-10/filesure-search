Groq AI Chat Link: https://grok.com/share/bGVnYWN5LWNvcHk_b6f1d39c-9461-47a9-96c1-18b7a372c607

Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.
FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.
There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Tuesday, 29 December at 11:59 pm India time.
The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:
Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)
Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:
What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?

what should i exactly do
Exact deliverables for the FileSure take-home project:

1. Build the product
Download the CSV of ~600 fake companies: [careers.filesure.in/public/data/companies.csv](https://careers.filesure.in/public/data/companies.csv)
Create a search page that:
Finds companies by name, old name, or company number
Handles spelling mistakes (fuzzy search)
Shows enough info to distinguish similar companies
Lets users filter by state and status
Handles empty / wrong / very long input clearly (shows “nothing found” + suggestions)
Design it like a real product for CAs, lawyers, and business owners (clean, usable on phone + laptop)
2. Put it online
Deploy the page on any free host (Vercel, Netlify, GitHub Pages, etc.)
The live link must open for anyone without login
3. Submit these 4 things by Tuesday 29 December 11:59 pm IST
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
Assessment criteria (what they care about)
AI steering – 35 pts
System architecture – 20
Functionality – 20
Presentation – 15
Design – 10
Deadline is strict: 29 Dec 2026, 11:59 pm India time.

Would you like me to help you start building it (architecture, tech stack, fuzzy search approach, etc.)?

what techstack will you suggest and i want to bulid this project froe free
Recommended free tech stack (best for this project):

Core Stack
Layer	Tool	Why it’s good for this project	Cost
Framework	Vite + React 19	Fast, modern, you already know it	Free
Styling	Tailwind CSS	Quick, clean, mobile-first design	Free
Fuzzy Search	Fuse.js	Excellent for name / old name / CIN with typos	Free
Language	TypeScript (optional)	Safer code, better DX	Free
Hosting	Vercel	Best free hosting for Vite apps, auto-deploy	Free
Why this stack?
Only 600 companies → you can load the entire CSV in the browser. No backend needed.
Everything stays completely free.
You already have experience with Vite + React + Tailwind (from your Atlas project).
Fuse.js handles spelling mistakes very well out of the box.
Vercel gives you a clean URL and HTTPS in 2 minutes.
Alternative (if you want even simpler)
Next.js (App Router) + Tailwind + Fuse.js → also free on Vercel
(slightly heavier than pure Vite, but still excellent)
What I recommend you avoid for this task
Backend (Node, Firebase, Supabase, etc.) → unnecessary for 600 records
Paid services
Over-engineered state management (Redux, Zustand, etc.)
Final suggestion:

Text
Vite + React 19 + Tailwind CSS + Fuse.js → Deploy on Vercel
Would you like me to give you the exact project structure + starter commands so you can start right now?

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

see this and give me a correct tech stack and tell me how to build this project
Correct & Recommended Tech Stack

Purpose	Tool	Reason	Cost
Project setup	Vite + React 19	Fast, simple, perfect for static app	Free
Language	TypeScript	Safer code, better for assessment	Free
Styling	Tailwind CSS	Clean, responsive UI quickly	Free
CSV reading	Papa Parse	Reliable way to parse the company CSV	Free
Fuzzy Search	Fuse.js (primary)	Good enough for 600 records	Free
Alternative Search	MiniSearch (backup)	Better word-by-word matching if Fuse fails	Free
Hosting	Vercel	Free, easy, automatic deploys	Free
This stack is correct and sufficient. No backend is needed.

How to Build the Project (Step-by-step)
1. Project Setup
Bash
npm create vite@latest filesure-search -- --template react-ts
cd filesure-search
npm install
npm install papa-parse fuse.js
npm install -D tailwindcss @tailwindcss/vite
2. Recommended Folder Structure
Text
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
3. Key Features You Must Implement
Name Normalization (normalize.ts)

Remove/normalize suffixes: Private Limited, Pvt. Ltd., Pvt Ltd, (India), etc.
This improves ranking a lot.
Search Logic (search.ts)

Prefer exact / partial match on Company Number first.
Then fuzzy search on:
Company Name
Old Name
When result comes from Old Name → show “Formerly: …”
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
4. Deployment
Bash
# Push to GitHub
# Then go to vercel.com → Import project → Deploy
Priority Order (because deadline is tomorrow)
Today (tonight):

Setup project + load CSV with Papa Parse
Build basic search with Fuse.js
Show company name + number + state + status
Deploy a working version on Vercel
Tomorrow morning:
5. Improve name cleaning + old name handling
6. Add filters + better empty states
7. Polish design
8. Record the video
9. Export all AI chats into ai-chats/ folder

Would you like me to give you the complete starter code (App + search logic + normalize function) so you can start coding immediately?

yes ill build this in vs code so give me the full code for this Project Setup and Recommended Folder Structure and this is the company csv