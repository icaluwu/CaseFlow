# Deployment Guide

CaseFlow AI is fully configured to be deployed on Vercel at zero cost to start.

## 1. Push to GitHub
Commit your project to a new GitHub repository:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/caseflow-ai.git
git push -u origin main
```

## 2. Connect to Vercel
1. Go to [vercel.com](https://vercel.com/) and login with GitHub.
2. Click **Add New** -> **Project**.
3. Import your `caseflow-ai` repository.
4. Vercel will automatically detect `nextjs` from `vercel.json`.

## 3. Configure Environment Variables
Before hitting Deploy, expand the **Environment Variables** section. Add the following key:
- `ANYTHING_AI_API_KEY`: Your generated secret key from the Anything API portal.

## 4. Deploy!
Click **Deploy**. Within 2 minutes, your case study generator will be live on the web!
