//Given an undirected graph with tree characteristics, consisting of V vertices numbered from 0 to V-1,
//  represented by an adjacency list adj[][], where adj[u] contains all vertices connected to vertex u.

//Any vertex can be chosen as the root of the tree. Find all the vertices that, when chosen as the root,
//  result in the minimum possible height of the tree.

Note:// The height of a rooted tree is defined as the maximum number of edges on the path from the root to
// any leaf node. Return the resulting vertices in any order.

Examples: 

Input: adj = [[2], [2], [0, 1, 3], [2, 4], [3]]
Output: [2, 3]
Explanation:// If we choose vertices 2 or 3 as the root, the resulting tree has the minimum possible height,
// which is 2.
  
Input: adj = [[1, 2, 3], [0], [0], [0]]
Output: [0]
Explanation:// Only vertex 0 as root gives the minimum possible height, which is 1.
  
Constraints

//1 ≤ adj.size() ≤ 105
//0 ≤ adj[i][j] < adj.size()



/**
 * @param {number[][]} adj
 * @returns {number[]}
 */

class Solution {
    minHeightRoot(adj) {
        let n = adj.length;

        if (n === 1) return [0];

        let deg = new Array(n).fill(0);
        let q = [];

        for (let i = 0; i < n; i++) {
            deg[i] = adj[i].length;
            if (deg[i] === 1) q.push(i);
        }

        let remaining = n;
        let front = 0;

        while (remaining > 2) {
            let sz = q.length - front;
            remaining -= sz;

            for (let i = 0; i < sz; i++) {
                let u = q[front++];

                for (let v of adj[u]) {
                    deg[v]--;

                    if (deg[v] === 1) {
                        q.push(v);
                    }
                }
            }
        }

        return q.slice(front);
    }
}

   