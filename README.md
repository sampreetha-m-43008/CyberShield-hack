# CyberShield — Cybersecurity Awareness & Digital Safety Platform

CyberShield is a responsive, browser-based educational platform that helps learners understand common cybersecurity risks and practise safer digital habits.

## Features
- Interactive dashboard with locally saved learning progress
- Six cybersecurity learning guides
- Ten-question knowledge quiz with instant explanations and scoring
- Fictional cyber-threat scenarios with warning signs and safer responses
- Local password-strength estimator (password input is not stored or transmitted)
- Digital safety checklist saved in browser LocalStorage
- Responsive dark interface for desktop and mobile

## Technology
- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage

No backend, account registration, paid API or external database is required.

## Run locally
1. Download or clone this repository.
2. Open the `CyberShield` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Navigate through the sidebar to explore the modules.

## Deploy to GitHub Pages
1. Create a public GitHub repository named `CyberShield`.
2. Upload the contents of this folder (make sure `index.html` is in the repository root).
3. Open **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The URL will be shown in the Pages settings.

## Deploy to Netlify
1. Sign in to Netlify and choose **Add new site → Deploy manually**.
2. Drag the complete `CyberShield` project folder into the deployment drop area.
3. Netlify will publish the static website and provide a public URL.
4. Test the published URL on desktop and mobile.

Alternatively, connect the GitHub repository to Netlify for automatic deployments after each push.

## Privacy and limitations
- Quiz progress and checklist selections are stored in this browser using LocalStorage.
- The password estimator runs locally and does not store or transmit the entered text. For demonstrations, use a sample password rather than a password used for a real account.
- Scenario messages are fictional educational examples. The application is not an antivirus, live phishing detector, password breach checker or incident-response service.
- The app does not provide real-time threat intelligence or guarantee that a website is safe.

## Suggested hackathon demonstration
1. Show the dashboard and progress cards.
2. Open a learning guide such as phishing.
3. Complete the quiz and show the score.
4. Inspect a fictional suspicious message in Spot the Threat.
5. Try the local password estimator with a sample phrase.
6. Complete checklist items and refresh the page to show saved progress.

## Project domain
Cybersecurity and Digital Safety

## Project objective
To improve cybersecurity awareness by teaching users to identify common online threats and apply practical digital safety habits through interactive learning activities.
