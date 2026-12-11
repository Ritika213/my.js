//Given an undirected connected graph with V vertices numbered from 0 to V - 1, represented as an adjacency list adj[][],
//  where adj[u] contains all vertices directly connected to vertex u.

//Find the diameter of the graph. Diameter of a graph is the number of edges in the longest path between any two
//  vertices in the graph.

Note:// The graph does not contain any cycles.

Examples:

Input: adj = [[1, 4], [0, 3, 2], [1, 5], [1], [0], [2]]
    
Output: 4
Explanation// The longest path in the graph is from vertices 4 to vertices 5 (4 -> 0 -> 1 -> 2 -> 5).

Input: adj = [[2, 4, 3], [3, 6], [0], [0, 1, 5], [0], [3], [1]]
    
Output: 4
Explanation:// The longest path in the graph is from vertices 2 to vertices 6 (2 -> 0 -> 3 -> 1 -> 6).
Constraints

//2 ≤ adj.size() ≤ 105
//0 ≤ adj[i][j] < adj.size()



class Solution {
    diameter(adj) {
        let n = adj.length;
        let visited = new Array(n).fill(false);
        this.ans = 0;

        this.dfs(adj, visited, 0);

        return this.ans;
    }

    dfs(adj, visited, src) {
        visited[src] = true;

        let temp1 = 0;
        let temp2 = 0;

        for (let nbr of adj[src]) {
            if (!visited[nbr]) {
                let h = 1 + this.dfs(adj, visited, nbr);

                if (h > temp1) {
                    temp2 = temp1;
                    temp1 = h;
                } else if (h > temp2) {
                    temp2 = h;
                }
            }
        }

        this.ans = Math.max(this.ans, temp1 + temp2);

        return temp1;
    }
}
