//Given an integer array arr[] and two integers l and r, find the number of subarrays whose maximum element
//  lies in the range [l, r] (inclusive).

Examples:

Input: arr = [1, 2, 3, 4, 5], l = 2, r = 5
Output: 14
Explanation:// Valid subarrays are: [2], [3], [4], [5], [1, 2], [2, 3], [3, 4], [4, 5], [1, 2, 3], [2, 3, 4],
 [3, 4, 5], [1, 2, 3, 4], [2, 3, 4, 5], [1, 2, 3, 4, 5]
//Input: arr[] = [3, 1, 6, 4], l = 3, r = 6
//Output: 9
//Explanation Valid subarrays are: [3], [6], [4], [3, 1], [1, 6], [6, 4], [3, 1, 6], [1, 6, 4], [3, 1, 6, 4].
//Input: arr = [1, 2, 3, 4], l = 5, r = 7
//Output: 0
//Explanation: There is no subarray where the maximum is at least 5 and at most 7.
//Constraints:

//1 ≤ arr.size() ≤ 5 * 104
//1 ≤ arr[i] ≤ 108
//1 ≤ l ≤ r
//r ≤ 108


class Solution {
    /**
     * @param {number[]} arr
     * @param {number} l
     * @param {number} r
     * @returns {number}
     */
    countSubarrays(arr, l, r) {
        
        let count = (x) => {
            let res = 0;
            let n = arr.length;
            let i = 0;

            while (i < n) {
                if (arr[i] > x) {
                    i++;
                    continue;
                }

                let j = i;

                while (j < n && arr[j] <= x) {
                    j++;
                }

                let m = j - i;
                res += (m * (m + 1)) / 2;

                i = j;
            }

            return res;
        };

        return count(r) - count(l - 1);
    }
}