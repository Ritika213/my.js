//Given an undirected graph represented by an adjacency list adj[][], check whether the graph is bipartite or not.

//A bipartite graph is a graph whose vertices can be colored using two colors such that no two adjacent 
// vertices have the same color. Equivalently, the vertices can be divided into two disjoint sets such that:

//Every edge connects a vertex from one set to a vertex in the other set.
//No edge connects two vertices within the same set.
Examples:

Input: adj = [[1], [0, 2], [1]]
Bipartite-Graph
Output: true
Explanation:// The vertices can be colored using two colors such that every pair of adjacent vertices has different colors.
Input: adj = [[3, 2], [2], [0, 1, 3], [0, 2]]




Output: false 
Explanation// The vertices form a triangle, so it is not possible to color them using two colors without
// two adjacent vertices having the same color.

Constraints

//2 ≤ adj.size() ≤ 5 * 104
//0 ≤ adj[i][j] < adj.size()



/**
 * @param {number[][]} adj
 * @returns {boolean}
 */

class Solution {
    isBipartite(adj) {
        let V = adj.length;
        let color = new Array(V).fill(-1);

        let q = [];

        for (let i = 0; i < V; i++) {
            if (color[i] === -1) {
                q.push(i);
                color[i] = 0;

                while (q.length > 0) {
                    let curr = q.shift();

                    for (let neigh of adj[curr]) {
                        if (color[neigh] === -1) {
                            color[neigh] = 1 - color[curr];
                            q.push(neigh);
                        } 
                        else if (color[neigh] === color[curr]) {
                            return false;
                        }
                    }
                }
            }
        }

        return true;
    }
}
