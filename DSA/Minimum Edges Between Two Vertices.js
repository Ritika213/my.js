//Given an undirected graph represented by an adjacency list adj[][] and two vertices u and v, find the
//  minimum number of edges in a path from vertex u to vertex v.

//If no path exists between the two vertices, return -1.

Examples:

Input: adj = [[1], [0, 2], [1, 3], [2, 4, 5], [3, 5], [4, 3]], u = 2, v = 5

Output: 2
Explanation:// The path between vertex 2 and vertex 5: 2 -> 3 -> 5, has 2 edges.
Input: adj = [[2, 3], [2], [1, 0], [0], [5], [4]], u = 1, v = 5


Output: -1
Explanation:// There is no path between the two vertices.
Constraints:

//2 ≤ adj.size() ≤ 105
//0 ≤ adj[i][j], u, v < adj.size()
u != v



class Solution {
    minEdges(adj, u, v) {
        if (u === v) return 0;

        let n = adj.length;
        let dist = new Array(n).fill(-1);
        let q = [];

        dist[u] = 0;
        q.push(u);

        let front = 0;

        while (front < q.length) {
            let curr = q[front++];

            for (let neighbor of adj[curr]) {
                if (dist[neighbor] === -1) {
                    dist[neighbor] = dist[curr] + 1;

                    if (neighbor === v) {
                        return dist[neighbor];
                    }

                    q.push(neighbor);
                }
            }
        }

        return -1;
    }
}

