//Given an undirected graph with V vertices numbered from 0 to V - 1, represented by an adjacency list adj[][],
//  where adj[u] contains all vertices adjacent to vertex u, find if the graph contains a cycle.

//Return true if the graph contains a cycle; otherwise, return false.

Note: //The graph may consist of multiple connected components.

Examples:

Input: adj = [[1, 2], [0, 2], [0, 1, 3], [2]]
Output: true
Explanation 

//1 -> 2 -> 0 -> 1 is a cycle.


Input: adj = [[1], [0, 2], [1, 3], [2]]
Output: false
Explanation: 

//No cycle in the graph.
Constraints

//2 ≤ adj.size() ≤ 5 * 104
//0 ≤ adj[i][j] < adj.size()


/**
 * @param {number[][]} adj
 * @returns {boolean}
 */

class Solution {
    
     dfs(node, parent, visited, adj) {

           visited[node] = 1;

           for (let neighbor of adj[node]) {

               if (!visited[neighbor]) {
                   if (this.dfs(neighbor, node, visited, adj))
                       return true;
               }
               else if (neighbor != parent) {
                   return true;
               }
           }

           return false;
       }
    isCycle(adj) {
        
        let V = adj.length;
                let visited= new Array(V).fill(0);

                for (let i = 0; i < V; i++) {
                    if (!visited[i]) {
                        if (this.dfs(i, -1, visited, adj))
                            return true;
                    }
                }

                return false;
    }
}