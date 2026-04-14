# CaseFlow AI - Next.js Hackathon Template
**Author:** [Teuku Vaickal Rizki Irdian](https://icaluwu.site)

CaseFlow AI is a config-driven, AI-powered case study and portfolio builder created specifically for the **Anything Marketplace Hackathon**.

## 🎯 What is CaseFlow AI?
CaseFlow AI solves the "blank-page syndrome" for freelancers, agencies, SaaS platforms, and consultants trying to build case studies for their portfolios. Writing a high-converting case study from scratch is tedious and time-consuming. CaseFlow AI allows users to simply dump their raw project notes, unstructured bullet points, or rough metrics into a text box, select a brand "voice", and instantly generate a beautifully laid-out, conversion-optimized case study page. 

## 🚀 Hackathon Value Proposition
In the context of the Anything Marketplace Hackathon, CaseFlow AI is designed as a highly-remixable "Template Application". It's built cleanly on the Next.js App Router and controlled primarily by a single JSON configuration file (`site.json`). This means other developers or non-technical business owners can buy or fork this template, edit their brand colors and layout sections in the JSON, and deploy their own specialized generic "Case Study Generator" apps to Vercel in less than 5 minutes.

## Features
- **Config-Driven Architecture**: Easily toggle on/off sections (Hero, Metrics, Testimonials, Timeline, CTA) and edit brand colors globally via `site.json` without touching component code.
- **Dynamic AI Prompting**: Select between built-in personas (Agency, SaaS, Freelancer, E-commerce, Consultant) to strictly control the AI's copywriting tone.
- **Interactive Live Preview Canvas**: An immersive split-screen editor where you paste raw notes on the left, and watch the AI dynamically map the extracted details directly onto high-fidelity React UI on the right.
- **Anything AI Infrastructure**: Powered entirely by Anything AI API.

## Quick Setup
1. Clone the repository.
2. Run `npm install`.
3. Rename `src/.env.example` to `.env` and assign your `ANYTHING_AI_API_KEY`.
4. Run `npm run dev` and navigate to `http://localhost:3000/editor`.

## Documentation
- See [REMIX.md](./REMIX.md) to learn how you can customize and monetize this template on the Anything Marketplace.
- See [DEPLOY.md](./DEPLOY.md) for a guide on how to ship your resulting generator on Vercel.

## License
Created by [Teuku Vaickal Rizki Irdian](https://icaluwu.site). Code released under the [MIT License](./LICENSE.md).
