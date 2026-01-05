# Nearest Cab Detection System using Dijkstra's Algorithm

A full-stack web application that finds the nearest cab to a user's location using Dijkstra's shortest path algorithm with Haversine distance calculation for real GPS coordinates.

---

## 👥 Team Members

| Name | Roll No | USN |
|------|---------|-----|
| **Amogh Kini** | 119 | 01FE24BCS119 |
| **Sharanabasava Patil** | 128 | 01FE24BCS061 |
| **Aprameya Bannigol** | 130 | 01FE24BCS063 |

---

## 📖 Project Overview

This project implements a cab detection system that calculates the shortest distance between a user's location and multiple cab locations using real-world GPS coordinates (latitude and longitude). The system uses **Dijkstra's Algorithm** combined with the **Haversine formula** to find the nearest cab accurately.

### Key Features

- **Real GPS Calculations**: Uses latitude and longitude coordinates with Haversine distance formula
- **Dijkstra's Algorithm**: Finds the shortest path in a complete graph of locations
- **Interactive Visualization**: SVG-based map showing user location, cabs, and paths
- **Real-time Results**: Displays nearest cab with distance and complete path
- **Modern UI**: Clean, professional dark-mode interface built with React

---

## 🔬 How It Works

### Architecture

The application consists of three main components:

1. **Frontend (React + Vite)**: User interface for input and visualization
2. **Backend (Node.js + Express)**: API server that executes the C++ algorithm
3. **C++ Algorithm**: Core computation engine using Dijkstra's algorithm

### Data Flow

```
User Input (Coordinates) 
    ↓
React Frontend
    ↓
POST /api/find-nearest-cab
    ↓
Express Backend
    ↓
Compile & Execute C++ (dijkstra.exe)
    ↓
Parse Results
    ↓
JSON Response
    ↓
Frontend Visualization
```

---

## 📐 Algorithms and Formulas

### 1. Haversine Distance Formula

The Haversine formula calculates the great-circle distance between two points on a sphere given their latitude and longitude.

**Formula:**
```
a = sin²(Δφ/2) + cos(φ₁) × cos(φ₂) × sin²(Δλ/2)
c = 2 × atan2(√a, √(1−a))
d = R × c
```

Where:
- `φ` = latitude (in radians)
- `λ` = longitude (in radians)
- `R` = Earth's radius = 6371 km
- `d` = distance between two points

**Implementation (C++):**
```cpp
double haversineDistance(double lat1, double lon1, double lat2, double lon2) {
    double dLat = toRadians(lat2 - lat1);
    double dLon = toRadians(lon2 - lon1);
    
    lat1 = toRadians(lat1);
    lat2 = toRadians(lat2);
    
    double a = sin(dLat / 2) * sin(dLat / 2) +
               cos(lat1) * cos(lat2) *
               sin(dLon / 2) * sin(dLon / 2);
    
    double c = 2 * atan2(sqrt(a), sqrt(1 - a));
    
    return EARTH_RADIUS_KM * c;  // 6371.0 km
}
```

### 2. Dijkstra's Shortest Path Algorithm

Dijkstra's algorithm finds the shortest path between nodes in a graph. In our case:
- **Nodes**: User location (node 0) and cab locations (nodes 1, 2, 3, ...)
- **Edges**: Haversine distances between all pairs of locations
- **Graph Type**: Complete graph (every node connected to every other node)

**Algorithm Steps:**

1. **Initialize**: Set distance to start node as 0, all others as infinity
2. **Priority Queue**: Use min-heap to always process the nearest unvisited node
3. **Relaxation**: For each neighbor, update distance if a shorter path is found
4. **Repeat**: Continue until all nodes are processed
5. **Result**: Return the minimum distance and path

**Time Complexity:** O((V + E) log V) where V = vertices, E = edges

**Implementation (C++):**
```cpp
pair<double, vector<int>> dijkstra(vector<vector<pair<int, double>>> &graph, 
                                    int start, int end, int n) {
    vector<double> dist(n, INF);
    vector<int> parent(n, -1);
    priority_queue<Node, vector<Node>, greater<Node>> pq;
    
    dist[start] = 0;
    pq.push(Node(start, 0));
    
    while (!pq.empty()) {
        Node current = pq.top();
        pq.pop();
        
        int u = current.id;
        
        if (current.distance > dist[u]) continue;
        
        for (auto &edge : graph[u]) {
            int v = edge.first;
            double weight = edge.second;
            
            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                parent[v] = u;
                pq.push(Node(v, dist[v]));
            }
        }
    }
    
    // Reconstruct path
    vector<int> path;
    int current = end;
    while (current != -1) {
        path.push_back(current);
        current = parent[current];
    }
    reverse(path.begin(), path.end());
    
    return {dist[end], path};
}
```

### 3. Complete Graph Construction

For N cabs + 1 user location, we create a complete graph with (N+1) nodes:

```cpp
// Node 0 = User Location
// Nodes 1 to N = Cab Locations

for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i != j) {
            double distance = haversineDistance(
                locations[i].latitude, locations[i].longitude,
                locations[j].latitude, locations[j].longitude
            );
            graph[i].push_back({j, distance});
        }
    }
}
```

### 4. Finding Nearest Cab

After building the graph, we run Dijkstra's algorithm from the user's location (node 0) to all cab locations and select the one with minimum distance:

```cpp
double minDistance = INF;
int nearestCab = -1;

for (int i = 1; i < n; i++) {  // Skip node 0 (user)
    auto [distance, path] = dijkstra(graph, 0, i, n);
    if (distance < minDistance) {
        minDistance = distance;
        nearestCab = i;
    }
}
```

---

## 🛠️ Technology Stack

### Frontend
- **React 18.2.0**: UI library
- **Vite 5.0.0**: Fast build tool and dev server
- **Lucide React**: Icon library
- **Pure CSS**: Custom styling with animations

### Backend
- **Node.js**: JavaScript runtime
- **Express 4.18.2**: Web framework
- **CORS**: Cross-origin resource sharing
- **Child Process**: Execute C++ programs

### Algorithm
- **C++17**: Core algorithm implementation
- **g++ (MinGW)**: C++ compiler
- **Standard Library**: STL containers (priority_queue, vector, etc.)

---

## 📊 Project Structure

```
project/
├── backend/
│   ├── server.js          # Express API server
│   ├── package.json       # Node dependencies
│   └── node_modules/
│
├── cpp/
│   ├── dijkstra.cpp       # Core algorithm
│   └── dijkstra.exe       # Compiled executable
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── App.css        # App styles
│   │   ├── index.css      # Global styles
│   │   ├── main.jsx       # React entry point
│   │   └── components/
│   │       ├── Header.jsx
│   │       ├── InputPanel.jsx
│   │       ├── MapVisualization.jsx
│   │       ├── ResultPanel.jsx
│   │       ├── ConsoleOutput.jsx
│   │       └── *.css      # Component styles
│   ├── package.json       # React dependencies
│   ├── vite.config.js     # Vite configuration
│   └── index.html         # HTML entry point
│
├── README.md              # This file
└── QUICKSTART.md          # Setup instructions
```

---

## 🎯 Use Cases

1. **Ride-Hailing Apps**: Find nearest available cab to passenger
2. **Emergency Services**: Locate closest ambulance or police vehicle
3. **Delivery Systems**: Assign nearest delivery driver to order
4. **Fleet Management**: Optimize vehicle dispatch based on location
5. **Geographic Analysis**: Study distance patterns in transportation networks

---

## 📈 Performance Characteristics

- **Space Complexity**: O(V²) for complete graph storage
- **Time Complexity**: O(V² log V) for V nodes (user + cabs)
- **Accuracy**: Haversine formula accurate within 0.5% for short distances
- **Scalability**: Efficient for up to 1000+ cab locations

---

## 🔍 Example Calculation

**Scenario:**
- User Location: New Delhi (28.7041°N, 77.1025°E)
- Cab 1: Connaught Place (28.6519°N, 77.2315°E)
- Cab 2: Karol Bagh (28.7305°N, 77.1150°E)

**Step 1:** Calculate Haversine distances
- User → Cab 1: ~13.5 km
- User → Cab 2: ~3.2 km

**Step 2:** Build complete graph with 3 nodes (user + 2 cabs)

**Step 3:** Run Dijkstra from User (node 0)

**Step 4:** Find minimum distance
- **Result**: Cab 2 is nearest at 3.2 km

---

## 🚀 Getting Started

See [QUICKSTART.md](./QUICKSTART.md) for detailed setup instructions.

---

## 📝 License

MIT License - Feel free to use this project for educational purposes.

---

## 🙏 Acknowledgments

- **DSA Course**: Data Structures and Algorithms fundamentals
- **Graph Theory**: Dijkstra's shortest path algorithm
- **Geographic Calculations**: Haversine distance formula
- **Modern Web Development**: React, Node.js, and C++ integration