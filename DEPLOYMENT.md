# Deployment Guide

## 🚀 Option 1: Vercel (Frontend) + Render (Backend) - RECOMMENDED

### Step 1: Deploy Backend on Render

1. Go to [render.com](https://render.com) and sign up with GitHub
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository: `DAA-course-project`
4. Configure:
   - **Name**: `cab-detection-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: 
     ```bash
     npm install && cd ../cpp && g++ dijkstra.cpp -o dijkstra.exe -std=c++17
     ```
   - **Start Command**: `node server.js`
   - **Instance Type**: Free
5. Add Environment Variable:
   - Key: `PORT`
   - Value: `10000`
6. Click **"Create Web Service"**
7. Wait for deployment (5-10 mins)
8. Copy your backend URL: `https://cab-detection-backend.onrender.com`

### Step 2: Deploy Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your repository: `DAA-course-project`
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add Environment Variable:
   - Key: `VITE_API_URL`
   - Value: `https://cab-detection-backend.onrender.com` (your Render URL)
6. Click **"Deploy"**
7. Your site will be live at: `https://your-project.vercel.app`

**Note**: Render free tier spins down after 15 mins of inactivity. First request may take 30-60 seconds.

---

## 🚂 Option 2: Railway - Single Platform

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click **"New Project"** → **"Deploy from GitHub repo"**
4. Select `DAA-course-project`

### Deploy Backend:
1. Click **"Add Service"** → **"GitHub Repo"**
2. Settings:
   - **Root Directory**: `backend`
   - Railway auto-detects Node.js
3. Add Build Command in Settings:
   ```bash
   npm install && cd ../cpp && g++ dijkstra.cpp -o dijkstra.exe -std=c++17
   ```
4. Generate Domain (Settings → Networking → Generate Domain)
5. Copy backend URL: `https://your-backend.up.railway.app`

### Deploy Frontend:
1. Click **"Add Service"** → **"GitHub Repo"** (same repo)
2. Settings:
   - **Root Directory**: `frontend`
3. Add Environment Variable:
   - `VITE_API_URL` = your backend Railway URL
4. Generate Domain
5. Your frontend is live!

---

## 🌊 Option 3: Netlify (Frontend) + Render (Backend)

### Backend: Same as Option 1

### Frontend on Netlify:
1. Go to [netlify.com](https://netlify.com)
2. **"Add new site"** → **"Import an existing project"**
3. Connect GitHub → Select repo
4. Configure:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
5. Add Environment Variable:
   - `VITE_API_URL` = your Render backend URL
6. Deploy!

---

## 🐳 Option 4: Docker + Any Cloud (AWS, DigitalOcean, etc.)

### Create Dockerfiles

**Backend Dockerfile** (`backend/Dockerfile`):
```dockerfile
FROM node:18-alpine

# Install g++ for C++ compilation
RUN apk add --no-cache g++

WORKDIR /app

# Copy backend files
COPY backend/package*.json ./backend/
COPY cpp/ ./cpp/

# Install dependencies and compile C++
RUN cd backend && npm install
RUN cd cpp && g++ dijkstra.cpp -o dijkstra.exe -std=c++17

# Copy server file
COPY backend/server.js ./backend/

WORKDIR /app/backend

EXPOSE 5000

CMD ["node", "server.js"]
```

**Frontend Dockerfile** (`frontend/Dockerfile`):
```dockerfile
FROM node:18-alpine AS build

WORKDIR /app

COPY frontend/package*.json ./
RUN npm install

COPY frontend/ ./
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
```

**Frontend nginx.conf**:
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**docker-compose.yml**:
```yaml
version: '3.8'

services:
  backend:
    build:
      context: .
      dockerfile: backend/Dockerfile
    ports:
      - "5000:5000"
    environment:
      - PORT=5000

  frontend:
    build:
      context: .
      dockerfile: frontend/Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend
    environment:
      - VITE_API_URL=http://localhost:5000
```

Deploy to any cloud:
```bash
docker-compose up -d
```

---

## 🖥️ Option 5: VPS (Ubuntu Server)

### 1. Get a VPS
- DigitalOcean Droplet ($6/month)
- AWS EC2 (Free tier available)
- Linode ($5/month)

### 2. SSH into server and install dependencies:
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install g++
sudo apt install -y g++ build-essential

# Install Nginx
sudo apt install -y nginx

# Install PM2
sudo npm install -g pm2
```

### 3. Clone and setup:
```bash
cd /var/www
git clone https://github.com/Akenzz/DAA-course-project.git
cd DAA-course-project

# Build frontend
cd frontend
npm install
npm run build

# Setup backend
cd ../backend
npm install

# Compile C++
cd ../cpp
g++ dijkstra.cpp -o dijkstra.exe -std=c++17
```

### 4. Run backend with PM2:
```bash
cd /var/www/DAA-course-project/backend
pm2 start server.js --name cab-backend
pm2 startup
pm2 save
```

### 5. Configure Nginx:
```bash
sudo nano /etc/nginx/sites-available/cab-detection
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/DAA-course-project/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/cab-detection /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 6. Setup SSL (Optional but recommended):
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## 📊 Comparison

| Platform | Frontend | Backend | Cost | Difficulty | Best For |
|----------|----------|---------|------|------------|----------|
| **Vercel + Render** | Free | Free* | Free | ⭐ Easy | Quick demos |
| **Railway** | Free | Free* | Free | ⭐ Easy | All-in-one |
| **Netlify + Render** | Free | Free* | Free | ⭐ Easy | Alternative |
| **Docker + Cloud** | Variable | Variable | $5-50/mo | ⭐⭐⭐ Medium | Production |
| **VPS** | Included | Included | $5-10/mo | ⭐⭐⭐⭐ Hard | Full control |

*Free tiers have limitations (sleep after inactivity, 512MB RAM)

---

## 🔧 Post-Deployment Checklist

- [ ] Backend health check: `https://your-backend.com/api/find-nearest-cab` (POST request)
- [ ] Frontend loads correctly
- [ ] "Load Sample" button works
- [ ] "Find Nearest Cab" returns results
- [ ] Console output displays
- [ ] Map visualization renders
- [ ] No CORS errors in browser console
- [ ] Custom coordinates work
- [ ] Add/Remove cab functionality works

---

## 🐛 Common Issues

### CORS Errors
Add to `backend/server.js`:
```javascript
app.use(cors({
    origin: ['https://your-frontend.vercel.app', 'https://your-frontend.netlify.app']
}));
```

### Backend Timeout
Render free tier sleeps after 15 mins. First request takes 30-60s to wake up.

### C++ Not Found
Ensure build command includes:
```bash
cd ../cpp && g++ dijkstra.cpp -o dijkstra.exe -std=c++17
```

### Environment Variable Not Working
Make sure to rebuild/redeploy after adding environment variables.

---

## 🎉 You're Live!

Share your project:
- Frontend: `https://your-project.vercel.app`
- GitHub: `https://github.com/Akenzz/DAA-course-project`
- Demo Video: Record a walkthrough showing the algorithm in action!

**Tip**: Add your live URL to the README.md for easy access!
