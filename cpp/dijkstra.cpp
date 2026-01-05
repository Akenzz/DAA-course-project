#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <limits>
#include <iomanip>
#include <algorithm>

using namespace std;

const double EARTH_RADIUS_KM = 6371.0;
const double INF = numeric_limits<double>::infinity();
const double PI = 3.14159265358979323846;

// Structure to represent a location with GPS coordinates
struct Location
{
    int id;
    double latitude;
    double longitude;

    Location(int i, double lat, double lon) : id(i), latitude(lat), longitude(lon) {}
};

// Convert degrees to radians
double toRadians(double degrees)
{
    return degrees * PI / 180.0;
}

// Calculate Haversine distance between two GPS coordinates
double haversineDistance(double lat1, double lon1, double lat2, double lon2)
{
    double dLat = toRadians(lat2 - lat1);
    double dLon = toRadians(lon2 - lon1);

    lat1 = toRadians(lat1);
    lat2 = toRadians(lat2);

    double a = sin(dLat / 2) * sin(dLat / 2) +
               cos(lat1) * cos(lat2) *
                   sin(dLon / 2) * sin(dLon / 2);

    double c = 2 * atan2(sqrt(a), sqrt(1 - a));

    return EARTH_RADIUS_KM * c;
}

// Structure for priority queue in Dijkstra's algorithm
struct Node
{
    int id;
    double distance;

    Node(int i, double d) : id(i), distance(d) {}

    bool operator>(const Node &other) const
    {
        return distance > other.distance;
    }
};

// Dijkstra's algorithm to find shortest path
pair<double, vector<int>> dijkstra(vector<vector<pair<int, double>>> &graph, int start, int end, int n)
{
    vector<double> dist(n, INF);
    vector<int> parent(n, -1);
    priority_queue<Node, vector<Node>, greater<Node>> pq;

    dist[start] = 0;
    pq.push(Node(start, 0));

    while (!pq.empty())
    {
        Node current = pq.top();
        pq.pop();

        int u = current.id;

        if (current.distance > dist[u])
            continue;

        for (auto &edge : graph[u])
        {
            int v = edge.first;
            double weight = edge.second;

            if (dist[u] + weight < dist[v])
            {
                dist[v] = dist[u] + weight;
                parent[v] = u;
                pq.push(Node(v, dist[v]));
            }
        }
    }

    // Reconstruct path
    vector<int> path;
    if (dist[end] != INF)
    {
        int current = end;
        while (current != -1)
        {
            path.push_back(current);
            current = parent[current];
        }
        reverse(path.begin(), path.end());
    }

    return {dist[end], path};
}

int main()
{
    // Read user location
    double userLat, userLon;
    cin >> userLat >> userLon;

    // Read number of cabs
    int numCabs;
    cin >> numCabs;

    vector<Location> locations;
    locations.push_back(Location(0, userLat, userLon)); // User is node 0

    // Read cab locations
    for (int i = 1; i <= numCabs; i++)
    {
        double lat, lon;
        cin >> lat >> lon;
        locations.push_back(Location(i, lat, lon));
    }

    int n = locations.size();

    // Build complete graph with Haversine distances
    vector<vector<pair<int, double>>> graph(n);

    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++)
        {
            if (i != j)
            {
                double dist = haversineDistance(
                    locations[i].latitude, locations[i].longitude,
                    locations[j].latitude, locations[j].longitude);
                graph[i].push_back({j, dist});
            }
        }
    }

    // Find nearest cab using Dijkstra's algorithm
    int nearestCab = -1;
    double minDistance = INF;
    vector<int> shortestPath;

    for (int i = 1; i <= numCabs; i++)
    {
        auto result = dijkstra(graph, 0, i, n);
        double distance = result.first;

        if (distance < minDistance)
        {
            minDistance = distance;
            nearestCab = i;
            shortestPath = result.second;
        }
    }

    // Output results in structured format
    cout << "NEAREST_CAB:" << nearestCab << endl;
    cout << "DISTANCE:" << fixed << setprecision(3) << minDistance << endl;
    cout << "PATH:";
    for (int i = 0; i < shortestPath.size(); i++)
    {
        cout << shortestPath[i];
        if (i < shortestPath.size() - 1)
            cout << "->";
    }
    cout << endl;

    // Output all cab distances for visualization
    cout << "ALL_CABS:";
    for (int i = 1; i <= numCabs; i++)
    {
        auto result = dijkstra(graph, 0, i, n);
        cout << i << "," << fixed << setprecision(3) << result.first;
        if (i < numCabs)
            cout << ";";
    }
    cout << endl;

    return 0;
}
