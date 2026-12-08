//Given an undirected, weighted, and connected graph represented by an adjacency list adj[][][], where adj[u] 
// contains pairs [v, w] representing an edge between vertices u and v with weight w.

//A Minimum Spanning Tree (MST) is a subset of edges that connects all vertices of the graph without forming
//  any cycle and has the minimum possible total edge weight.

//Find the total weight of the Minimum Spanning Tree (MST) using Prim's Algorithm.

Examples:

Input: adj = [[[1, 5], [2, 1]], [[0, 5], [2, 3]], [[0, 1], [1, 3]]]
 
Output: 4
Explanation
//The MST contains edges (0, 2) with weight 1 and (1, 2) with weight 3. The total weight is 1 + 3 = 4.
Input: adj = [[[1, 5]], [[0, 5]]]

 

Output: 5 
Explanation: //Only one Spanning Tree is possible which has a weight of 5.
Constraints:

//2 ≤ adj.size() ≤ 103
//0 ≤ adj[i][j][0] < adj.size()
//1 ≤ adj[i][j][1] ≤ 103
adj[i][j].size() = 2




/**
 * @param {number[][][]} adj
 * @return {number}
 */

class Solution {
    primMST(adj) {
        let n = adj.length;
        let vis = new Array(n).fill(false);

        let pq = [];
        let ans = 0;

        pq.push([0, 0]);

        while (pq.length > 0) {
            pq.sort((a, b) => a[0] - b[0]);

            let [w, u] = pq.shift();

            if (vis[u]) continue;

            vis[u] = true;
            ans += w;

            for (let edge of adj[u]) {
                let v = edge[0];
                let wt = edge[1];

                if (!vis[v]) {
                    pq.push([wt, v]);
                }
            }
        }

        return ans;
    }
}


