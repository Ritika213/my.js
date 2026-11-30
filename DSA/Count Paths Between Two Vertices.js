//Given a Directed Acyclic Graph (DAG) with V vertices numbered from 0 to V - 1, represented by an adjacency
//  list adj[][], where adj[i] contains all vertices reachable from vertex i through a directed edge.

//You are also given two vertices u and v, count the total number of distinct paths from vertex u to vertex v.
//  If no path exists between vertex u and vertex v, return 0.

Note:// Since the number of distinct paths can be very large, return modulo 109 + 7.

Examples:

Input: adj = [[1, 2, 4], [3, 4], [4], [2], []], u = 0, v = 4
Output: 4
Explanation 

//There are 4 paths from 0 to 4.
//0 -> 4


//There are 4 paths from 0 to 4.
//0 -> 4
//0 -> 1 -> 4
//0 -> 2 -> 4
//0 -> 1 -> 3 -> 2 -> 4.
Input: adj = [[1, 3], [2, 3], [3], []], u = 0, v = 3
Output: 3
Explanation

//There are 3 paths from 0 to 3.
//0 -> 3
//0 -> 1 -> 3
//0 -> 1 -> 2 -> 3.

Constraints:

//2 ≤ adj.size() ≤ 5 * 104
//0 ≤ adj[i][j], u, v < adj.size()
u != v




/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @return {number}
 */

class Solution {
    countPaths(adj, u, v) {
        let n = adj.length;

        let indegree = new Array(n).fill(0);

        // Calculate indegree
        for (let i = 0; i < n; i++) {
            for (let nei of adj[i]) {
                indegree[nei]++;
            }
        }

        // Topological sort
        let q = [];
        let front = 0;
        let topo = [];

        for (let i = 0; i < n; i++) {
            if (indegree[i] === 0) {
                q.push(i);
            }
        }

        while (front < q.length) {
            let node = q[front++];
            topo.push(node);

            for (let nei of adj[node]) {
                indegree[nei]--;

                if (indegree[nei] === 0) {
                    q.push(nei);
                }
            }
        }

        // DP
        const MOD = 1000000007;
        let dp = new Array(n).fill(0);

        dp[u] = 1;

        for (let node of topo) {
            for (let nei of adj[node]) {
                dp[nei] = (dp[nei] + dp[node]) % MOD;
            }
        }

        return dp[v];
    }
}
