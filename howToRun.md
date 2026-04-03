# How to Run HealthConcern Locally

This platform uses a standard Monorepo structure, meaning that the **Frontend** (Client) and the **Backend** (Server) are two completely separate applications living in the same folder. They must be installed and run locally in parallel.

---

## 🛠️ Step 1: Install Dependencies
Before running the code, your computer needs to download all the open-source libraries required by both folders.

1. **Open a terminal** and navigate to your `server` directory, then install its dependencies:
   ```bash
   cd server
   npm install
   ```

2. **Open a second terminal window** and navigate to your `client` directory, then install its dependencies:
   ```bash
   cd client
   npm install --legacy-peer-deps
   ```
   *(Note: `--legacy-peer-deps` helps resolve React 19 version mismatches gracefully).*

---

## 🔑 Step 2: Configure Environment Secret Keys
You cannot run HealthConcern locally without real cloud credentials.

1. **Backend Database & AI:**
   Open `/server/.env` and ensure your exact real keys are pasted identically:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<admin>:<your-password>@cluster0...
   PINECONE_API_KEY=your_pinecone_secret_key
   OPENAI_API_KEY=sk-...
   JWT_SECRET=super_secret_jwt_key
   FIREBASE_PROJECT_ID=healthconcern-1234
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk@...
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
   CLOUDINARY_CLOUD_NAME=your_string
   CLOUDINARY_API_KEY=timestamp_numbers
   CLOUDINARY_API_SECRET=your_auth_secret
   ```

2. **Frontend UI Connectivity:**
   Open `/client/.env` and ensure your safe UI keys are inserted:
   ```env
   VITE_FIREBASE_PROJECT_ID=healthconcern-1234
   VITE_CLOUDINARY_CLOUD_NAME=your_string
   VITE_CLOUDINARY_API_KEY=timestamp_numbers
   ```

---

## 🚀 Step 3: Run the Complete Platform
You must always run the Node Server first so the Database connects before you launch the React UI.

1. **Boot the Backend:**
   In your **first terminal** that is inside the `server/` folder:
   ```bash
   npm run dev
   ```
   *Expected Output: "MongoDB Connected", "Firebase initialized", "Server running on port 5000".*

2. **Boot the Frontend UI:**
   In your **second terminal** that is inside the `client/` folder:
   ```bash
   npm run dev
   ```
   *Expected Output: "VITE v5.4.21 ready in 545 ms - Local: http://localhost:3000".*

---

## 🧪 Step 4: Interact & Test
- Go to **`http://localhost:3000`** in your browser (Chrome/Edge/Brave).
- Do not use Terminal 1 or Terminal 2 while they are running this app. If you need a standard terminal inside Visual Studio Code, open a new third terminal window!
- **To shut down the app**: Go to both terminals and press `Ctrl + C` on your keyboard, then press `Y` if it asks you to terminate.
