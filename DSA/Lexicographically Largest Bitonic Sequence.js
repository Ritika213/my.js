//Given three integers n, l and r, construct the lexicographically largest bitonic sequence of length n such
//  that every element lies within the range [l, r] (inclusive).

//A bitonic sequence is a sequence that first strictly increases and then strictly decreases,
//  with exactly one peak element.
//Both the strictly increasing and strictly decreasing parts must contain at least two elements each,
//  including the common peak element.
//If no such sequence can be constructed, return [-1].

Examples:

Input: n = 5, l = 3, r = 10
Output: [9, 10, 9, 8, 7]
Explanation// The sequence strictly increases from 9 to 10 and then strictly decreases from 10 to 7. 
//It is the lexicographically largest valid bitonic sequence of length 5 within the given range.
Input: n = 7, l = 2, r = 5
Output: [2, 3, 4, 5, 4, 3, 2]
Explanation:// The sequence strictly increases from 2 to 5 and then strictly decreases from 5 to 2.
Input: n = 6, l = 1, r = 3
Output: [-1]
Explanation:// The maximum possible length of a bitonic sequence is 5. Therefore, constructing a sequence of
// length 6 is not possible.
Constraints

//3 ≤ n ≤ 105
//1 ≤ l ≤ r
//r ≤ 109


class Solution {
    /**
     * @param {number} n
     * @param {number} l
     * @param {number} r
     * @returns {number[]}
     */
    bitonicArray(n, l, r) {
        // code here
        let diff = r - l;

        if (2 * diff + 1 < n) {
            return [-1];
        }

        let cut = (n - diff <= 2) ? 1 : n - diff - 1;

        let ans = new Array(n);

        ans[cut] = r;

        for (let i = cut - 1; i >= 0; i--) {
            ans[i] = ans[i + 1] - 1;
        }

        for (let i = cut + 1; i < n; i++) {
            ans[i] = ans[i - 1] - 1;
        }

        return ans;
    }
}