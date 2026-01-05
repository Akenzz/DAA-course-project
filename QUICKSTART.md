# Quick Start Guide

Complete setup instructions to run the Nearest Cab Detection System on your local machine.

---

## 📋 Prerequisites

Before starting, ensure you have the following installed:

### Required Software

1. **Node.js** (v16 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **g++ Compiler** (C++17 or higher)
   - **Windows**: Install MinGW-w64
     - Download: https://sourceforge.net/projects/mingw-w64/
     - Add to PATH: `C:\mingw64\bin`
   - **Linux**: `sudo apt-get install g++`
   - **macOS**: `xcode-select --install`
   - Verify: `g++ --version`

3. **Git** (optional, for cloning)
   - Download: https://git-scm.com/

---

## 🚀 Installation Steps

### Step 1: Project Setup

```bash
# Navigate to project directory
cd D:\DSA\project

# Verify folder structure
dir  # Windows
ls   # Linux/macOS
```

You should see:
```
backend/
cpp/
frontend/
README.md
QUICKSTART.md
```

### Step 2: Install Backend Dependencies

```bash
# Navigate to backend folder
cd backend

# Install Node.js packages
npm install

# Expected packages:
# - express (v4.18.2)
# - cors (v2.8.5)
# - body-parser (v1.20.2)
```

### Step 3: Compile C++ Algorithm

```bash
# Navigate to cpp folder
cd ../cpp

# Compile with g++
g++ -o dijkstra.exe dijkstra.cpp -std=c++17

# Verify compilation
dir dijkstra.exe  # Windows
ls dijkstra.exe   # Linux/macOS
```

**Note:** The `.exe` extension works on all platforms (Linux/macOS will ignore it).

### Step 4: Install Frontend Dependencies

```bash
# Navigate to frontend folder
cd ../frontend

# Install React packages
npm install

# Expected packages:
# - react (v18.2.0)
# - react-dom (v18.2.0)
# - vite (v5.0.0)
# - lucide-react (v0.263.1)
```

---

## ▶️ Running the Application

You need **THREE** terminal windows running simultaneously:

### Terminal 1: Backend Server

```bash
# From project root
cd backend

# Start Express server
npm start

# Expected output:
# > node server.js
# Compiling C++ code...
# C++ code compiled successfully
# Server running on http://localhost:5000
```

**Backend runs on:** `http://localhost:5000`

### Terminal 2: Frontend Dev Server

```bash
# From project root
cd frontend

# Start Vite dev server
npm run dev

# Expected output:
# > vite
# 
#   VITE v5.0.0  ready in XXX ms
#
#   ➜  Local:   http://localhost:3000/
#   ➜  Network: use --host to expose
```

**Frontend runs on:** `http://localhost:3000`

### Terminal 3: C++ Testing (Optional)

```bash
# From project root
cd cpp

# Test C++ directly
./dijkstra.exe

# Enter inputs manually:
# User latitude: 28.7041
# User longitude: 77.1025
# Number of cabs: 2
# Cab 1 - Latitude: 28.6519
# Cab 1 - Longitude: 77.2315
# Cab 2 - Latitude: 28.7305
# Cab 2 - Longitude: 77.1150
```

---

## 🌐 Access the Application

1. Open your browser
2. Navigate to: **http://localhost:3000**
3. You should see the dark-themed cab detection interface

---

## 📂 Project File Structure

### Detailed Directory Layout

```
D:\DSA\project/
│
├── backend/                      # Node.js Express API
│   ├── server.js                # Main server file
│   │   ├── POST /api/find-nearest-cab
│   │   ├── Compiles C++ on startup
│   │   └── Executes dijkstra.exe with input data
│   ├── package.json             # Dependencies & scripts
│   └── node_modules/            # Installed packages
│
├── cpp/                         # C++ Algorithm Implementation
│   ├── dijkstra.cpp            # Source code
│   │   ├── haversineDistance() # GPS distance calculation
│   │   ├── dijkstra()          # Shortest path algorithm
│   │   └── main()              # Entry point with I/O
│   └── dijkstra.exe            # Compiled binary
│
├── frontend/                    # React User Interface
│   ├── src/
│   │   ├── main.jsx            # React entry point
│   │   ├── App.jsx             # Main application component
│   │   │   ├── State management
│   │   │   ├── API calls to backend
│   │   │   └── Component composition
│   │   ├── App.css             # Application styles
│   │   ├── index.css           # Global CSS utilities
│   │   │   ├── Reset styles
│   │   │   ├── Utility classes
│   │   │   └── Animations
│   │   └── components/
│   │       ├── Header.jsx      # App title & branding
│   │       ├── Header.css
│   │       ├── InputPanel.jsx  # Coordinate inputs & controls
│   │       ├── InputPanel.css
│   │       ├── MapVisualization.jsx  # SVG map display
│   │       ├── MapVisualization.css
│   │       │   ├── SVG coordinate mapping
│   │       │   ├── Path animations
│   │       │   └── Cab highlighting
│   │       ├── ResultPanel.jsx # Distance & path results
│   │       ├── ResultPanel.css
│   │       ├── ConsoleOutput.jsx # C++ output display
│   │       └── ConsoleOutput.css
│   ├── index.html              # HTML entry point
│   ├── package.json            # React dependencies
│   ├── vite.config.js          # Vite build configuration
│   └── node_modules/           # Installed packages
│
├── README.md                    # Project documentation
├── QUICKSTART.md               # This file
└── .gitignore                  # Git ignore rules
```

### Component Hierarchy

```
App.jsx
├── Header
├── InputPanel
│   ├── User Location Inputs
│   ├── Cab List (dynamic)
│   └── Action Buttons
├── MapVisualization
│   ├── SVG Canvas
│   ├── Grid Pattern
│   ├── User Marker (blue)
│   ├── Cab Markers (purple/green)
│   └── Path Lines (animated)
├── ResultPanel
│   ├── Nearest Cab Card
│   ├── Distance Card
│   └── Path Card
└── ConsoleOutput
    └── C++ Program Output
```

---

## 🎮 Using the Application

### Method 1: Load Sample Data

1. Click **"Load Sample"** button
2. Automatically loads Delhi coordinates
3. Executes algorithm immediately
4. View results on map and cards

### Method 2: Manual Input

1. **Enter User Location:**
   - Latitude: e.g., `28.7041`
   - Longitude: e.g., `77.1025`

2. **Add Cabs:**
   - Click **"Add Cab"** button
   - Enter latitude and longitude for each cab
   - New cabs appear at the top of the list

3. **Find Nearest Cab:**
   - Click **"Find Nearest Cab"** button
   - Wait for calculation (< 1 second)
   - View results

4. **Reset:**
   - Click **"Reset"** to clear all data

### Understanding the Results

- **Green Cab**: Nearest cab (highlighted with pulsing ring)
- **Purple Cabs**: Other cabs
- **Dashed Line**: Path from user to nearest cab
- **Distance Labels**: Displayed below each cab on map
- **Result Cards**: Show nearest cab ID, distance (km), and path

---

## 🔧 Configuration

### Backend Port (default: 5000)

Edit `backend/server.js`:
```javascript
const PORT = process.env.PORT || 5000;
```

### Frontend API URL

Edit `frontend/src/App.jsx`:
```javascript
const response = await fetch('http://localhost:5000/api/find-nearest-cab', {
    // ...
});
```

### C++ Constants

Edit `cpp/dijkstra.cpp`:
```cpp
const double EARTH_RADIUS_KM = 6371.0;  // Earth's radius
const double PI = 3.14159265358979323846;
```

---

## 🐛 Troubleshooting

### Issue: Backend won't start

**Error:** `Cannot find module 'express'`
```bash
cd backend
npm install
```

### Issue: C++ compilation fails

**Error:** `g++ is not recognized`
- Install MinGW-w64 and add to PATH
- Restart terminal after installation

**Error:** Compilation errors
```bash
# Try with verbose output
g++ -v -o dijkstra.exe dijkstra.cpp -std=c++17
```

### Issue: Frontend blank/white screen

1. Check browser console (F12) for errors
2. Ensure backend is running on port 5000
3. Clear browser cache and reload

### Issue: CORS errors

**Error:** `Access to fetch has been blocked by CORS policy`
- Ensure backend server is running
- Check `cors` is installed in backend
- Verify frontend fetches from `http://localhost:5000`

### Issue: Wrong nearest cab

- Verify coordinates are correct (lat: -90 to 90, lon: -180 to 180)
- Check C++ compilation is up to date
- Ensure backend compiled C++ on startup

### Issue: Port already in use

**Backend (port 5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/macOS
lsof -i :5000
kill -9 <PID>
```

**Frontend (port 3000):**
```bash
# Change port in terminal
PORT=3001 npm run dev
```

---

## 🧪 Testing

### Test C++ Directly

```bash
cd cpp
./dijkstra.exe
```

Input test data:
```
28.7041
77.1025
2
28.6519
77.2315
28.7305
77.1150
```

Expected output:
```
NEAREST_CAB:2
DISTANCE:3.21
PATH:0->2
ALL_CABS:1,13.52;2,3.21;
```

### Test Backend API

Using curl:
```bash
curl -X POST http://localhost:5000/api/find-nearest-cab \
  -H "Content-Type: application/json" \
  -d '{
    "userLocation": {"latitude": 28.7041, "longitude": 77.1025},
    "cabs": [
      {"id": 1, "latitude": 28.6519, "longitude": 77.2315, "index": 0},
      {"id": 2, "latitude": 28.7305, "longitude": 77.1150, "index": 1}
    ]
  }'
```

Expected response:
```json
{
  "success": true,
  "data": {
    "nearestCab": 2,
    "distance": "3.21",
    "path": "0->2",
    "allCabs": [
      {"id": 1, "distance": 13.52},
      {"id": 2, "distance": 3.21}
    ]
  }
}
```

---

## 📦 Building for Production

### Build Frontend

```bash
cd frontend
npm run build

# Output in: frontend/dist/
```

### Deploy

1. **Frontend**: Upload `dist/` folder to web server
2. **Backend**: Deploy `backend/` to Node.js hosting (Heroku, AWS, etc.)
3. **C++**: Ensure g++ available or pre-compile `dijkstra.exe`

---

## 🔄 Development Workflow

### Hot Reload

Both frontend and backend support hot reload:

- **Frontend**: Vite automatically reloads on file changes
- **Backend**: Use `nodemon` for auto-restart:
  ```bash
  cd backend
  npm install -g nodemon
  nodemon server.js
  ```

### Debugging

**Frontend:**
- Open browser DevTools (F12)
- Check Console tab for errors
- Use React DevTools extension

**Backend:**
- Add `console.log()` statements in `server.js`
- Check terminal output

**C++:**
- Add debug prints: `cerr << "Debug: " << value << endl;`
- Recompile after changes: `g++ -o dijkstra.exe dijkstra.cpp -std=c++17`

---

## 📚 Additional Resources

- **Dijkstra's Algorithm**: https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm
- **Haversine Formula**: https://en.wikipedia.org/wiki/Haversine_formula
- **React Documentation**: https://react.dev/
- **Express.js Guide**: https://expressjs.com/
- **C++ Reference**: https://cppreference.com/

---

## 💡 Tips & Best Practices

1. **Always compile C++ before running**: Changes to `dijkstra.cpp` require recompilation
2. **Start backend first**: Frontend needs backend API to be running
3. **Use sample data**: Quick way to test functionality
4. **Check coordinates**: Invalid coordinates cause errors
5. **Monitor terminal output**: Shows compilation status and errors
6. **Keep terminals open**: All three terminals must run simultaneously

---

## 🎓 Learning Objectives

After completing this project, you'll understand:

- ✅ Graph algorithms (Dijkstra's shortest path)
- ✅ GPS coordinate calculations (Haversine formula)
- ✅ Full-stack development (React + Node.js + C++)
- ✅ RESTful API design
- ✅ Process communication (Node.js → C++)
- ✅ Data visualization with SVG
- ✅ Modern frontend development

---

## 📞 Support

If you encounter issues:

1. Check **Troubleshooting** section above
2. Verify all prerequisites are installed
3. Ensure correct Node.js and g++ versions
4. Review terminal output for error messages

---

**Ready to start? Follow the installation steps above and happy coding! 🚀**