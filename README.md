# IT-Hub Nepal: complete project and guide

A free, static website for Nepali IT beginners. It runs on GitHub Pages (free), and the email list is saved in a Google Sheet through Google Apps Script. No frameworks, no build step, no cost.

## What is inside

| Page | What it has |
|---|---|
| `index.html` | Home: what employers want, links to the other pages, email list invitation |
| `learn.html` | Direction quiz, roadmaps, "get ready to apply" checklist, project ideas, FAQ |
| `opportunities.html` | Free programs in Nepal, plus jobs, internships and events |
| `exam-prep.html` | Engineer license exam syllabus and model question PDFs |
| `community.html` | Live IT article previews, and stories |
| `join.html` | The email list form |
| `404.html` | The page people see when a link is broken |

```
it-hub-nepal/
  index.html  learn.html  opportunities.html  exam-prep.html  community.html  join.html  404.html
  style.css          the design for every page
  config.js          YOUR two settings: SCRIPT_URL and FACEBOOK_URL
  form.js            join form
  learn.js           quiz and roadmap buttons
  listings.js        jobs and events list (backup list; the Sheet is the main source)
  downloads.js       your PDF list
  news.js            live article previews
  pdfs/              put your PDF files here
  apps-script/Code.gs   goes into Google Apps Script, not on the website
  README.md          this guide
```

You need a free **GitHub** account and a free **Google** account.

---

## Step 1. Put in your own details

Open each file in a text editor (Notepad works) and search for `REPLACE`. Also search for `[` to find text in square brackets.

| Where | What to change |
|---|---|
| `config.js` | `FACEBOOK_URL`: your Facebook page address. `SCRIPT_URL`: you get this in step 2. |
| `index.html` | The "note from the maker" (write 2 or 3 sentences in your own words) and the Sources line |
| Footer of every page | Your contact email and your GitHub repository link |
| `<head>` of every page | `og-image.png`: make a 1200x630 image, put it in the repo, and use its full address. This is the picture shown when your link is shared. |
| `opportunities.html` | The `#` links on each program |
| `community.html` | The example stories: replace them with real ones |
| `404.html` | `REPO`: your repository name |

## Step 2. Google Sheet and Apps Script (saves signups, sends emails)

1. Create a Google Sheet. Rename the **first tab** to anything you like and type these headers in row 1: `Time | Name | Email | Interest | Goal | Mentor | Status`
2. Add a **second tab** named exactly `Listings`. Row 1: `Type | Title | Organization | Date | Link`. Type is Job, Internship or Event. Date is the last day to apply (or the event day). Link starts with https://. Rows with a past date disappear from the site by themselves.
3. In the Sheet open **Extensions > Apps Script**. Delete what is there and paste everything from `apps-script/Code.gs`.
4. At the top of that code, set `OWNER_EMAIL` and `SITE_URL`.
5. Click **Deploy > New deployment > Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click Deploy and allow the permissions (it includes sending email).
6. Copy the Web App URL (it ends in `/exec`) and paste it into `SCRIPT_URL` in `config.js`.
7. Keep this Sheet private. It holds people's emails.

Whenever you change `Code.gs` later: **Deploy > Manage deployments > Edit > New version**. Without that, the old code keeps running.

## Step 3. Publish on GitHub Pages

1. On GitHub, click **New repository**. Name it `it-hub-nepal`. Make it **Public**.
2. Unzip the project. In the repository click **Add file > Upload files**. Drag **everything inside** the `it-hub-nepal` folder (the pages, `.css`, `.js`, `pdfs` folder and so on, not the zip itself). Click **Commit changes**.
3. Go to **Settings > Pages**. Under Source choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute or two your site is at `https://YOUR-USERNAME.github.io/it-hub-nepal/`.

If your repository is named something else, change `REPO` in `404.html` and the addresses in the `og:image` lines.

## Step 4. Add your PDFs (engineer license syllabus and model questions)

1. Name each file simply, in lowercase with no spaces, for example `civil-syllabus-2024.pdf`.
2. On GitHub open the `pdfs` folder, then **Add file > Upload files**. Each file must be under 25 MB for web upload.
3. Open `downloads.js` and add one line for each file:
   `{ group: "Civil Engineering", type: "Syllabus", title: "Civil Engineering syllabus", note: "Source: Nepal Engineering Council, 2024", file: "pdfs/civil-syllabus-2024.pdf" },`
4. Delete the three example lines. A line with `file: ""` shows "Coming soon".
5. Only upload files you have the right to share, and write the source in `note`. Check the Nepal Engineering Council website for the latest syllabus. Old files go out of date.

File names are case-sensitive on GitHub: `Civil.pdf` and `civil.pdf` are different files.

## Step 5. Keep jobs and events fresh

Edit the `Listings` tab in your Sheet. You can do it from a phone. If the Sheet cannot be reached, the site shows the backup list in `listings.js`. Check the list on a schedule, and open each original post to confirm the date.

## Step 6. Monthly email (optional)

In Apps Script click the clock icon (**Triggers**), then **Add trigger**: function `sendMonthlyDigest`, event source **Time-driven**, **Month timer**. It emails the open listings to everyone who has not unsubscribed. Every email has an unsubscribe link. A free Google account can send about 100 emails a day, so a bigger list will not all be reached. Only turn this on if you will keep it up.

## Step 7. Test before you share it

- Open the site on your phone over mobile data. Check every menu link.
- Submit the form with your own email. A new row must appear in the Sheet, and the welcome email must arrive (check spam too).
- Click the unsubscribe link in that email. The Status column should say `Unsubscribed`.
- Add one row to the `Listings` tab and confirm it appears on the Opportunities page.
- Download one PDF. Take the quiz. Click the Facebook button.

## Changing things later

- On GitHub open a file, click the pencil icon, edit, then **Commit changes**. Wait a minute, then refresh.
- The menu and footer are repeated on every page. If you change them, change them in every `.html` file.
- Your Facebook address and Apps Script URL live only in `config.js`.

## If something goes wrong

- **The page looks plain (black text, blue links):** the design file is not loading. Keep all files in the same folder, keep the names exact, and open `index.html` from the unzipped folder, not from a chat preview.
- **Form says it is not connected:** `SCRIPT_URL` in `config.js` is still the placeholder.
- **Form says it could not submit:** check that the deployment is "Anyone", that the URL ends in `/exec`, and that you made a new version after changing the code.
- **No emails:** you may not have allowed the email permission, you may have hit the daily limit, or the message went to spam.
- **A PDF gives "page not found":** check the folder name `pdfs` and the exact file name, including capital letters.
- **The site shows 404 after publishing:** wait a few minutes. Make sure the repository is public, Pages is on, and `index.html` is at the top level.

## Privacy

The site saves name, email, interest, an optional goal, and whether someone offered to mentor. Keep the Sheet private, delete a person's row if they ask, and keep the line under the form true: it says every email has an unsubscribe link. If you add analytics or ads later, say so. Check which privacy rules apply to you. This guide is not legal advice.

## Ideas for later

A real logo and photos, your own domain and email address, "last reviewed" dates on guides, a `sitemap.xml` and Google Search Console, a monthly review of every link, and dark mode.
