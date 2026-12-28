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

How to put the project on GitHub (step-by-step)
A. Create a new public repository on GitHub

Go to github.com/new
Repository name: filesure-search (or any name you like)
Description: Company search take-home project for FileSure
Set visibility to Public
Do not check “Add a README”
Click Create repository

B. Push your local project to GitHub
Open terminal inside your filesure-search folder and run these commands one by one:
Bash

git init
git add .
git commit -m "Company search - FileSure take-home project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/filesure-search.git
git push -u origin main

Replace YOUR_USERNAME with your actual GitHub username.
If it asks for login:

Use a Personal Access Token (GitHub → Settings → Developer settings → Personal access tokens)
Next steps (recommended order)
Make sure ai-chats/ folder is inside the project and contains all your .md chat files.
Push to GitHub (commands above).
Go to vercel.com → Import the GitHub repository → Deploy.
Test the live link on phone + desktop (private window).
Record the 5–10 min video.
Submit everything on the FileSure “Send your work” page before 11:59 pm today.

i did A now tell me what should i do next

Next, push your code. The deadline is tonight at 11:59 pm, so get it online first and polish afterwards.

1. Open the right folder. In VS Code, open filesure-search (the folder that contains package.json), then open Terminal → New Terminal.

2. Check that it works.

bash
npm install
npm test
npm run build

If any of these shows an error, stop and paste it here.

3. Push to GitHub. Run these one line at a time, using your username:

bash
git init
git add .
git commit -m "Company search"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/filesure-search.git
git push -u origin main
If git isn't recognised, install it from git-scm.com and reopen VS Code.
If it says "Please tell me who you are", run git config --global user.name "Your Name" and git config --global user.email "you@example.com", then commit again.
If a browser window opens, sign in to GitHub. If the terminal asks for a password, use a personal access token with repository access.

4. Check GitHub. Refresh your repository page. You should see src, public, package.json and ai-chats, but not node_modules.

5. Deploy. On vercel.com, sign in with GitHub, choose Add New → Project, import filesure-search and click Deploy.

After that, send me the live link or a screenshot. Once your chat exports are in ai-chats, upload them with:

bash
git add ai-chats
git commit -m "Add AI chats"
git push

PS C:\Users\admin\Downloads\filesure-search\filesure-search> npm install

up to date, audited 71 packages in 3s

15 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\admin\Downloads\filesure-search\filesure-search> npm test

filesure-search@0.0.0 test
vitest run

 RUN  v5.1.2 C:/Users/admin/Downloads/filesure-search/filesure-search

 ✓ src/lib/search.test.ts (8 tests) 18ms
   ✓ typo 9ms
   ✓ word order 1ms
   ✓ half typed 1ms
   ✓ old name 1ms
   ✓ number 1ms
   ✓ partial number 0ms
   ✓ nonsense 1ms
   ✓ India is kept 1ms

 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  00:46:10
   Duration  622ms (transform 55%, import 33%, tests 8%, worker 5%)

PS C:\Users\admin\Downloads\filesure-search\filesure-search> npm run build

filesure-search@0.0.0 build
tsc -b && vite build

vite v8.4.6 building client environment for production...
✓ 24 modules transformed.
computing gzip size...
dist/index.html                   0.39 kB │ gzip:  0.26 kB
dist/assets/index-LcqPt8HU.css   15.67 kB │ gzip:  4.03 kB
dist/assets/index-CiEglmPL.js   260.41 kB │ gzip: 82.46 kB

✓ built in 513ms
PS C:\Users\admin\Downloads\filesure-search\filesure-search> git init
git : The term 'git' is not recognized as the name of a cmdlet, function, 
script file, or operable program. Check the spelling of the name, or if a path 
was included, verify that the path is correct and try again.
At line:1 char:1
+ git init
+ ~~~
    + CategoryInfo          : ObjectNotFound: (git:String) [], CommandNotFoundE 
   xception
    + FullyQualifiedErrorId : CommandNotFoundException

PS C:\Users\admin\Downloads\filesure-search\filesure-search> 
it says this in vs code

Checking the current local time.

Good news: the install, all 8 tests and the build passed. You only need to install Git.

Download Git for Windows from git-scm.com/download/win and run the installer. The default options are fine.
Close VS Code completely and open it again, so it can find Git.
Open the terminal in the same filesure-search folder and check:
powershell
git --version

If it prints a version number, continue.

Tell Git who you are (once only), using your GitHub email:
powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
Push the project, one line at a time, replacing YOUR_USERNAME:
powershell
git init
git add .
git commit -m "Company search"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/filesure-search.git
git push -u origin main

A browser window should open for GitHub sign-in; approve it. Warnings about "LF will be replaced by CRLF" are harmless.

If git --version still fails after reopening VS Code, restart your computer and try again.

PS C:\Users\admin\Downloads\filesure-search\filesure-search> git --version
git : The term 'git' is not recognized as the name of a cmdlet, function, 
script file, or operable program. Check the spelling of the name, or if a path 
was included, verify that the path is correct and try again.
At line:1 char:1
+ git --version
+ ~~~
    + CategoryInfo          : ObjectNotFound: (git:String) [], CommandNotFoundE 
   xception
    + FullyQualifiedErrorId : CommandNotFoundException

PS C:\Users\admin\Downloads\filesure-search\filesure-search>

Windows still can't find Git. First check whether it's installed, by pasting this into the terminal:

powershell
& "C:\Program Files\Git\cmd\git.exe" --version

If it prints a version, Git is installed but the terminal can't see it. Run this, then git --version again:

powershell
$env:Path += ";C:\Program Files\Git\cmd"

If it shows an error, it probably isn't installed there. Run:

powershell
winget install --id Git.Git -e --source winget

Accept any prompts, then close all VS Code windows, reopen your folder and run git --version.

Once you see a version number, continue from the git config step.

If it still fails after 10 minutes, don't lose more time on it. Install GitHub Desktop from desktop.github.com, sign in, then:

Choose File → Add local repository and select your filesure-search folder.
Click the create a repository link it offers, then Create repository.
Click Publish repository, untick Keep this code private, and publish. If it says the name already exists, delete the empty repository you made on GitHub and publish again.

GitHub Desktop leaves out node_modules too, because your project's .gitignore excludes it.

PS C:\Users\admin\Downloads\filesure-search\filesure-search> git --version
git : The term 'git' is not recognized as the name of a cmdlet, function, 
script file, or operable program. Check the spelling of the name, or if a path 
was included, verify that the path is correct and try again.
At line:1 char:1
+ git --version
+ ~~~
    + CategoryInfo          : ObjectNotFound: (git:String) [], CommandNotFoundE 
   xception
    + FullyQualifiedErrorId : CommandNotFoundException

PS C:\Users\admin\Downloads\filesure-search\filesure-search> & "C:\Program Files\Git\cmd\git.exe" --version
& : The term 'C:\Program Files\Git\cmd\git.exe' is not recognized as the name 
of a cmdlet, function, script file, or operable program. Check the spelling of 
the name, or if a path was included, verify that the path is correct and try 
again.
At line:1 char:3
+ & "C:\Program Files\Git\cmd\git.exe" --version
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (C:\Program Files\Git\cmd\git.exe 
   :String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException

PS C:\Users\admin\Downloads\filesure-search\filesure-search> $env:Path += ";C:\Program Files\Git\cmd"
PS C:\Users\admin\Downloads\filesure-search\filesure-search> $env:Path += ";C:\Program Files\Git\cmd"
PS C:\Users\admin\Downloads\filesure-search\filesure-search> winget install --id Git.Git -e --source winget
Found Git [Git.Git] Version 2.56.1.2
This application is licensed to you by its owner.
Microsoft is not responsible for, nor does it grant any licenses to, third-party packages.
Downloading https://github.com/git-for-windows/git/releases/download/v2.56.1.windows.2/Git-2.56.1.2-64-bit.exe
  ██████████████████████████████  71.7 MB / 71.7 MB
Successfully verified installer hash
Starting package install...
The installer will request to run as administrator. Expect a prompt.
Successfully installed
PS C:\Users\admin\Downloads\filesure-search\filesure-search>

Git is installed now. The terminal you have open just can't see it yet.

Close every VS Code window, then reopen your filesure-search folder.
Open a new terminal and run:
powershell
git --version

It should show version 2.56.1. If it still says "not recognized", restart your computer.

Set your details (once only):
powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
Push the project, one line at a time, with your GitHub username in the URL:
powershell
git init
git add .
git commit -m "Company search"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/filesure-search.git
git push -u origin main

Sign in to GitHub in the browser window if it appears. When the push finishes, refresh your repository page; you should see your files there.

PS C:\Users\admin\Downloads\filesure-search\filesure-search> ^C PS C:\Users\admin\Downloads\filesure-search\filesure-search> git --version git version 2.56.1.windows.2 PS C:\Users\admin\Downloads\filesure-search\filesure-search> git config
Pasted · 72 lines

is it done

Checking the author email on the last commits.

The GitHub part is done. Your code and both chat files are pushed. The project still needs to be deployed, recorded and submitted.

Small fix first: your Git email says gmai.com instead of gmail.com. If that's a typo, run:

powershell
git config --global user.email "shaikayisha2005@gmail.com"
git commit --amend --reset-author --no-edit
git push --force-with-lease

Then deploy:

Go to vercel.com and sign in with GitHub.
Choose Add New → Project, then import filesure-search.
Leave the settings as they are (it should detect Vite) and click Deploy.
Open the live link in a private window and on your phone. Try manthn logistcs, everline foods, 100137, asdfgh and a filter on its own.

Still to do today, before 11:59 pm:

[ ] Deploy and test the live link
[ ] Record the video, with camera and screen (5–10 minutes)
[ ] Export this chat again, replace the old file, check that your messages appear in full, then git add ai-chats, git commit -m "Update chats" and git push
[ ] Submit the live link, repository link, chat share links and video on Send your work

Send me the live link or a phone screenshot once it's up, and we can check the design before you record.

how do i fix it?

If you mean the email typo (gmai.com), open the VS Code terminal in your filesure-search folder and run these one at a time:

powershell
git config --global user.email "shaikayisha2005@gmail.com"
git commit --amend --reset-author --no-edit
git push --force-with-lease

The first line corrects your email, the second applies it to your commit, and the third updates GitHub. To check it worked, run:

powershell
git log -1 --format="%ae"

It should show shaikayisha2005@gmail.com. If that isn't your address, use your real GitHub email in the first command.

This fix is optional for the site to work, so don't let it delay deploying. If you meant a different problem, paste the error or a screenshot.

branch 'main' set up to track 'origin/main'.
PS C:\Users\admin\Downloads\filesure-search\filesure-search> git log -1 --format="%ae"\Users\admin\Downloads\filesure-search\filesure-search> 
shaikayisha2005@gmai.com
PS C:\Users\admin\Downloads\filesure-search\filesure-search> 
it says this

That shows the old email, so the change hasn't been applied yet. Paste these one line at a time, pressing Enter after each:

powershell
git config --global user.email "shaikayisha2005@gmail.com"
powershell
git commit --amend --reset-author --no-edit
powershell
git push --force-with-lease

Then check:

powershell
git log -1 --format="%ae"

It should now show shaikayisha2005@gmail.com. The first command prints nothing when it works, which is normal.

Once that's done, move on to deploying on Vercel.

how do i do that

To deploy on Vercel:

Open vercel.com/new.
Choose Continue with GitHub, sign in and approve. If asked for a plan, pick Hobby (free).
Find filesure-search in the list and click Import. If it isn't there, click Adjust GitHub App Permissions (or Add GitHub Account) and give Vercel access to that repository.
Check that the preset says Vite, leave everything else unchanged, and click Deploy.
When it finishes, click Continue to Dashboard and copy the address under Domains. That's your live link.
Open it in a private window to confirm it loads without signing in.

If you meant the email fix, click in the VS Code terminal, paste the first command and press Enter, then do the same for the next two. It's optional, so skip it if you're short of time.

Click the black GitHub button.

In the window that opens, sign in as ayisha-10 and click Authorize.
If asked to install Vercel on GitHub, choose Only select repositories, pick filesure-search, then click Install.
When your repository appears in the list, click Import next to it.
Check that the preset says Vite, then click Deploy.

Or paste this into the top box and click Deploy, but that route may make a copy of your repository, so use the GitHub button if you can:

https://github.com/ayisha-10/filesure-search

Once it says the deployment succeeded, send me the live link or a screenshot.

This screen would make a copy of your repository, which you don't need. It appears when the URL is pasted into the top box.

Go back to vercel.com/new. Don't paste anything into the top box.
Click the black GitHub button under "Select a Git provider".
Sign in and authorize if asked. When asked to install, choose Only select repositories, select filesure-search and click Install.
Click Import next to filesure-search.
Check that the preset says Vite, then click Deploy.

If you don't see your repository after connecting, click Adjust GitHub App Permissions and add filesure-search.

tell me clearly what should i do

Click the black Install button in the middle of the page.

A GitHub window opens. Choose your account, ayisha-10, and enter your password if asked.
Select Only select repositories.
Open Select repositories and choose filesure-search.
Click the green Install button.
Back on Vercel, click Import next to filesure-search.
Click Deploy and wait for the success screen.

If no window opens, check the right end of the address bar for a blocked pop-up and allow it.

Your laptop battery also looks low, so plug in the charger.

is it done>

Checking that the deployment is live and finding its public link.

Yes, your site is live, and it shows all 600 companies. The whole submission isn't finished yet.

Get the right link: click Continue to Project, then copy the short address under Domains (ending in .vercel.app). Open it in a private window and on your phone to check that it loads without a login.

Test these:

manthn logistcs (typo)
everline foods (old name)
100137 (partial number)
asdfgh (no results)
One state filter with an empty search box

Then, before 11:59 pm tonight:

Record the 5–10 minute video with camera and screen. Show the searches above, explain how they work, and mention the papa-parse mistake and how it was caught.
Export your chats again, replace the old files in ai-chats, and check that your messages appear in full. Then run:
powershell
git add ai-chats
git commit -m "Update chats"
git push
Submit the live link, https://github.com/ayisha-10/filesure-search, your chat share links and the video on Send your work.

It's late, so get some sleep and record when you're fresh.

It looks clean and works well for a first view. The names, status colours, company numbers and details are easy to read.

The vertical line after "Company search" is probably just a text cursor. If it stays after a refresh, press F7 to turn off Chrome's caret browsing, and make sure it's gone before recording.

Now type these into the search box:

Search	What you should see
manthn logistcs	Manthan Logistics companies
everline foods	Quillon Agro India, with "Formerly: Everline Foods Pvt Ltd"
100137	Bluepeak Infra India
asdfgh	"No companies found"

Then open the live link on your phone and check that nothing is cut off or needs sideways scrolling.

If all of that works, stop changing the code and move on to the video. Send me a screenshot of anything that looks wrong.