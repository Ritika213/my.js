//Given an integer n representing the number of points numbered from 0 to n - 1 and a 2D array intervals[][],
//  where each intervals[i] = [l, r, count] represents an operation that adds count to every point in the 
// range [l, r] (inclusive).

//Initially, the count at each point is 0. Return an array of size n containing the total count at each point
//  after applying all the given operations.

Examples:

Input: n = 5, intervals = [[0, 1, 9], [1, 3, 5], [2, 4, 7]]
Output: [9, 14, 12, 12, 7]
Explanation:// Initially, all points have a count of 0.
//Interval [0, 1, 9] updates the counts to [9, 9, 0, 0, 0].
//Interval [1, 3, 5] updates the counts to [9, 14, 5, 5, 0].
//Interval [2, 4, 7] updates the counts to [9, 14, 12, 12, 7].
Input: n = 4, intervals = [[0, 2, 2], [1, 3, 3]]
Output: [2, 5, 5, 3]
//Explanation: Initially, all points have a count of 0. 
//Interval [0, 2, 2] updates the counts to [2, 2, 2, 0]. 
//Interval [1, 3, 3] updates the counts to [2, 5, 5, 3].
Constraints:

//1 ≤ n, intervals.size() ≤ 105
intervals[i].size() = 3
//0 ≤ l ≤ r ≤ n-1
//1 ≤ count ≤ 104


/**
 * @param {number} n
 * @param {number[][]} intervals
 * @returns {number[]}
 */

class Solution {
    pointCounts(n, intervals) {
        
        let result= new Array(n).fill(0);

             for (let interval of intervals) {
               let l = interval[0], r = interval[1], cnt = interval[2];
               result[l] += cnt;
               if (r + 1 < n)
                 result[r + 1] -= cnt;
             }

             for (let i = 1; i < n; ++i) {
               result[i] += result[i - 1];
             }

             return result;
    }
}
