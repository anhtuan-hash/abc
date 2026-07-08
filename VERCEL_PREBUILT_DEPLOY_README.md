# Brian English Studio V7.8 - Vercel prebuilt deploy

This package includes the built `dist/` folder. Vercel is configured to skip npm install and skip build, then serve `dist/` directly.

Vercel settings for import:
- Install Command: `echo "Skipping npm install - prebuilt dist included"`
- Build Command: `echo "Skipping build - using prebuilt dist"`
- Output Directory: `dist`
- Framework Preset: Other or Vite are both OK, but keep the commands above.

Do not delete the `dist/` folder before deploying this prebuilt version.
