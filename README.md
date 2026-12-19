# AI Pixel Studio — Web + Android starter

Responsive AI image generator with Hindi/English prompts, a Node/Express backend, Hugging Face Inference Providers integration, and Android-ready Capacitor configuration.

## Important about "free"
The project source code is free. Hugging Face Inference Providers requires a Hugging Face account and token. Available credits, supported providers/models, quotas, and prices can change; free generation is **not guaranteed or unlimited**. Check the current pricing and model/provider availability before using it:
- [Hugging Face Inference Providers](https://huggingface.co/docs/inference-providers/index)
- [First API call guide](https://huggingface.co/docs/inference-providers/guides/first-api-call)

## 1. Create your Hugging Face token
1. Create/sign in to an account at [Hugging Face](https://huggingface.co/).
2. Open [Access Tokens](https://huggingface.co/settings/tokens) and create a token with the permissions required for Inference Providers.
3. Never share the token in chat, screenshots, GitHub, or frontend files.

## 2. Run locally
Install Node.js 20 or newer. In this project folder:
```bash
npm install
```
Copy `.env.example` to `.env`, then put your token in `HF_TOKEN`.
```bash
npm start
```
Open `http://localhost:3000`. If the chosen model/provider is not available to your account, choose a currently supported text-to-image model in the Hugging Face model catalogue and set `HF_IMAGE_MODEL` in `.env`.

## 3. Deploy the backend
GitHub Pages only hosts static files; it cannot run this Node API. Deploy the whole project to a Node.js host that supports environment variables. Add `HF_TOKEN` and optionally `HF_IMAGE_MODEL` in that host's secret/environment settings. Do not commit `.env`.
The app sends the prompt to `/api/generate`; the server calls Hugging Face and returns the generated image. Configure `CORS_ORIGIN` to your exact website origin where possible.

## 4. Android app
You need a computer with Android Studio, Android SDK, and a compatible JDK. An APK cannot be compiled in this ZIP alone.
1. Install dependencies: `npm install`
2. Generate the native project once: `npx cap add android`
3. Deploy the backend, then edit `public/config.js`:
   ```js
   window.API_BASE_URL = "https://YOUR-DEPLOYED-BACKEND";
   ```
4. Sync and open Android Studio:
   ```bash
   npx cap sync android
   npx cap open android
   ```
5. In Android Studio choose **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

## Included
- Hindi/English prompt entry
- Six visual styles
- Hugging Face text-to-image API adapter (FLUX.1-schnell default; model can be changed)
- Server-side API token handling
- Image preview and download
- Responsive mobile UI, PWA manifest/service worker
- Capacitor Android configuration

## Before public launch
Add user authentication, rate limiting, request quotas, moderation/safety controls, storage policy, privacy policy, and abuse protection. This starter is not a production-hardened public service. Free-tier quotas and provider availability can change.
