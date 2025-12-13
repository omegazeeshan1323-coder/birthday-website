# 🔒 How to Deploy Privately (GitHub + Vercel)

Since you want the code to remain **Private** on GitHub, we will use **Vercel** to host the website. Vercel can access your private code and publish it for free.

## Step 1: Create a Private Repo on GitHub
1.  Log in to [GitHub.com](https://github.com).
2.  Click the **+** (top right) -> **New repository**.
3.  **Repository name**: `birthday-surprise` (or whatever you like).
4.  🔴 **Select "Private"** (Important!).
5.  Click **Create repository**.
6.  Copy the URL (e.g., `https://github.com/YourUser/birthday-surprise.git`).

## Step 2: Push Your Code (Run in Terminal)
Run these commands in your VS Code terminal (I have already committed your files):

```bash
git branch -M main
git remote add origin <PASTE_YOUR_GITHUB_URL_HERE>
git push -u origin main
```
*(If it asks to sign in, follow the browser popup).*

## Step 3: Deploy with Vercel (Free & Private)
1.  Go to [vercel.com](https://vercel.com) and **Log in with GitHub**.
2.  Click **"Add New Project"**.
3.  You should see your `birthday-surprise` repo (even though it's private). Click **Import**.
4.  Click **Deploy**.

🎉 **Done!** Vercel will give you a live link (e.g., `birthday-surprise.vercel.app`) to share with her, but your code remains hidden in your private GitHub!
