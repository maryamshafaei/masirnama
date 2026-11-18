# Contributing to MasirNama

This project handles education data, so safety comes first.

## Rules
1. Never commit real student data. Use fake data only.
2. Never commit secrets (API keys, Supabase service keys, .env files).
3. Security-sensitive changes (auth, database policies, uploads) need extra review.
4. AI features must keep a human in the loop. No automatic decisions about students.

## Workflow
1. Fork the repository and create a branch.
2. Run "npm install" and "npm run dev".
3. Before a pull request, run "npm run lint" and "npm run build".
4. Open a pull request describing what changed and why.

Security problems: follow SECURITY.md instead of opening a public issue.
