//Given an undirected acyclic graph with V vertices numbered from 0 to V - 1, represented by an adjacency list 
// adj[][], and an integer x, find the level of vertex x.

//The level of a vertex is the minimum number of edges required to reach it from vertex 0.

//Return -1 if vertex x is not reachable from vertex 0.

Examples:

Input: adj = [[1, 2], [0, 3], [0, 4], [1], [2]], x = 4
 
Output: 2
Explanation:// The path from vertex 0 to vertex 4 is 0 -> 2 -> 4, which contains 2 edges. Therefore, 
//the level of vertex 4 is 2.
Input: adj = [[1, 2], [0, 3], [0, 5], [1], [6], [2], [4]], x = 4

Input: adj = [[1, 2], [0, 3], [0, 5], [1], [6], [2], [4]], x = 4
 
Output: -1
Explanation:// Vertex 4 is not connected to vertex 0. Therefore, vertex 4 cannot be reached from vertex 0, 
//so the answer is -1.
Constraints

//1 ≤ adj.size() ≤ 105
//0 ≤ adj[i][j], x < adj.size()
//The graph does not contain multiple edges.


/**
 * @param {number[][]} adj
 * @param {number} x
 * @return {number}
 */

class Solution {
    nodeLevel(adj, x) {
        let n = adj.length;

        let visited = new Array(n).fill(false);
        let q = [];

        q.push([0, 0]);
        visited[0] = true;

        let front = 0;

        while (front < q.length) {
            let [node, step] = q[front++];

            if (node === x) {
                return step;
            }

            for (let next of adj[node]) {
                if (!visited[next]) {
                    visited[next] = true;
                    q.push([next, step + 1]);
                }
            }
        }

        return -1;
    }
}