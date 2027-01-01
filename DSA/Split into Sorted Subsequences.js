//Given an arr[] of integers, partition the array into the minimum number of subsequences such that every 
// subsequence is strictly decreasing. Return the minimum number of subsequences required.

Examples:

Input: arr = [3, 5, 1, 2]
Output: 2
Explanation:// We partition the array into two strictly decreasing subsequences: [3, 1] and [5, 2].
Input: arr = [3, 3, 3]
Output: 3
Explanation: //Since the subsequences must be strictly decreasing, no two equal elements can belong to the
// same subsequence. Therefore, three subsequences are required: [3], [3] and [3].
Constraints

//1 ≤ arr.size() ≤ 106
//1 ≤ arr[i] ≤ 109


class Solution {
    minDecreasingSub(arr) {
        
        let tails = [];

        for (let x of arr) {
            let l = 0, r = tails.length;

            while (l < r) {
                let mid = Math.floor((l + r) / 2);

                if (tails[mid] <= x)
                    l = mid + 1;
                else
                    r = mid;
            }

            if (l === tails.length)
                tails.push(x);
            else
                tails[l] = x;
        }

        return tails.length;
    }
}