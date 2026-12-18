//Given an undirected weighted graph with V vertices numbered from 1 to V, represented by an adjacency list 
// adj[][][], where adj[u] contains pairs [v, w] representing an undirected edge between vertices u and v with weight w.

//You are also given two vertices src and dest. Find the shortest path from src to dest.

//If multiple shortest paths exist with the same total weight, return the one whose sequence of vertices is
//  lexicographically smallest.
//If no path exists between src and dest, return {-1}.
Note: //The graph contains only positive-weighted edges, and the adjacency list follows 1-based indexing.

Examples:

Input: adj = [[[2, 2], [4, 1]], [[1, 2], [5, 5], [3, 4]], [[2, 4], [4, 3], [5, 1]], [[1, 1], [3, 3]], 
[[2, 5], [3, 1]]], src = 1, dest = 5
Output: [1, 4, 3, 5]
Explanation// The shortest path from vertex 1 to vertex 5 is 1 -> 4 -> 3 -> 5 with a total weight of 5.
Input: adj = [[[2, 1], [3, 1]], [[1, 1], [4, 1], [5, 2]], [[1, 1], [4, 1]], [[2, 1], [3, 1], [6, 1]],
 [[2, 2], [6, 1]], [[4, 1], [5, 1]]], src = 1, dest = 6
Output: [1, 2, 4, 6]
Explanation:// There are two shortest paths from 1 to 6 with total weight 3: 1 -> 2 -> 4 -> 6 and 1 -> 3 -> 4 -> 6. 
//Since [1, 2, 4, 6] is lexicographically smaller, it is returned.

Input: adj = [[[2, 4]], [[1, 4], [3, 2]], [[2, 2]], [[5, 1]], [[4, 1]]], src = 1, dest = 5
Output: [-1]
Explanation //Since there is no path between vertices 1 and 5, so return [-1].

Constraints:

//2 ≤ adj.size() ≤ 5 * 104
//1 ≤ adj[i][j][0], src, dest ≤ adj.size()
//1 ≤ adj[i][j][1] ≤ 104
src != dest



class Solution {
    shortestPath(adj, src, dest) {
        let n = adj.length;

        let dist = new Array(n + 1).fill(Infinity);
        let pq = [];

        // Min Heap Push
        const push = (item) => {
            pq.push(item);
            let i = pq.length - 1;

            while (i > 0) {
                let p = Math.floor((i - 1) / 2);

                if (pq[p][0] <= pq[i][0]) break;

                [pq[p], pq[i]] = [pq[i], pq[p]];
                i = p;
            }
        };

        // Min Heap Pop
        const pop = () => {
            let res = pq[0];
            let last = pq.pop();

            if (pq.length > 0) {
                pq[0] = last;
                let i = 0;

                while (true) {
                    let l = 2 * i + 1;
                    let r = 2 * i + 2;
                    let s = i;

                    if (l < pq.length && pq[l][0] < pq[s][0])
                        s = l;

                    if (r < pq.length && pq[r][0] < pq[s][0])
                        s = r;

                    if (s === i) break;

                    [pq[i], pq[s]] = [pq[s], pq[i]];
                    i = s;
                }
            }

            return res;
        };

        // Step 1: Dijkstra from destination
        dist[dest] = 0;
        push([0, dest]);

        while (pq.length > 0) {
            let [d, u] = pop();

            if (d > dist[u]) continue;

            for (let [v, wt] of adj[u - 1]) {
                let nd = d + wt;

                if (nd < dist[v]) {
                    dist[v] = nd;
                    push([nd, v]);
                }
            }
        }

        if (dist[src] === Infinity) return [-1];

        // Step 2: Build lexicographically smallest path
        let ans = [src];
        let curr = src;

        while (curr !== dest) {
            let next = -1;

            for (let [v, wt] of adj[curr - 1]) {
                if (wt + dist[v] === dist[curr]) {
                    if (next === -1 || v < next) {
                        next = v;
                    }
                }
            }

            if (next === -1) return [-1];

            curr = next;
            ans.push(curr);
        }

        return ans;
    }
}


