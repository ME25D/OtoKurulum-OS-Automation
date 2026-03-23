# 🚀 OtoKurulum: Silent OS Package Automation

![Electron.js](https://img.shields.io/badge/Electron-191970?style=for-the-badge&logo=Electron&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![UI](https://img.shields.io/badge/UI-Cyberpunk_Theme-FF00CC?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)

## 🛠️ Architecture Overview
OtoKurulum is a decoupled desktop automation framework designed for Windows environments. It bypasses traditional manual software setups by directly interacting with the OS kernel and Windows Package Manager (`winget`) to orchestrate bulk installations, uninstallations, and system configurations entirely in the background (silent execution).

The architecture separates the frontend UI (Electron.js) from the core OS interaction engine (Python), allowing for high scalability and secure subprocess execution.

## 💻 Tech Stack
* **Frontend:** Electron.js, HTML/CSS (Cyberpunk UI)
* **Backend Engine:** Python 3.x
* **Package Manager:** `winget` CLI integration
* **Automation:** Scripted execution and OS-level subprocessing

## ⚙️ Build & Deployment (Developer Guide)

**1. Clone the Repository:**
```bash
git clone https://github.com/YOUR_USERNAME/otokurulum.git
cd otokurulum
2. Install Frontend Dependencies:

Bash
npm install
3. Compile the Python Backend Engine:
(The core engine must be compiled into a standalone executable for background execution)

Bash
pip install pyinstaller
pyinstaller --onefile --noconsole backend.py
Note: Move the generated backend.exe to the root directory.

4. Run / Distribute:

Bash
npm start          # Run in development mode
npm run dist       # Build the final distributable .exe
🚀 Roadmap
[x] Core UI/UX Design and Implementation

[x] Python - Electron Decoupling & Integration

[x] Silent Install/Uninstall Modes via winget

[ ] V2 In Progress: Integration of an Autonomous AI Operating System Agent (LLM Routing) for dynamic system management.

📄 License
Distributed under the MIT License.
