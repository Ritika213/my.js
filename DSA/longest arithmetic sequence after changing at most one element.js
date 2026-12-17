//given an integer array nums.

//A subarray is arithmetic if the difference between consecutive elements in the subarray is constant.

//You can replace at most one element in nums with any integer. Then, you select an arithmetic subarray from nums.

//Return an integer denoting the maximum length of the arithmetic subarray you can select.

 

//Example 1:

Input: nums = [9,7,5,10,1]

Output: 5

Explanation

//Replace nums[3] = 10 with 3. The array becomes [9, 7, 5, 3, 1].
//Select the subarray [9, 7, 5, 3, 1], which is arithmetic because consecutive elements have a common 
// difference of -2.

//Example 2:

Input: nums = [1,2,6,7]

Output: 3

Explanation:

//Replace nums[0] = 1 with -2. The array becomes [-2, 2, 6, 7].
//Select the subarray [-2, 2, 6, 7], which is arithmetic because consecutive elements have a common difference of 4.
 

Constraints:

4 <= nums.length <= 105
1 <= nums[i] <= 105


/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
   const n = nums.length;

    // pre[i]: the longest arithmetic subarray ending at nums[i]
    // Store the length and common difference, respectively
    const pre = Array.from({ length: n }, () => [1, 0]);

    let ans = 1;

    for (let i = 1; i < n; i++) {
        const d = nums[i] - nums[i - 1];

        if (pre[i - 1][1] === d) {
            pre[i] = [pre[i - 1][0] + 1, d];
        } else {
            pre[i] = [2, d];
        }

        ans = Math.max(ans, pre[i][0]);
    } 
     // The entire array is already an arithmetic subarray
    if (ans === n) {
        return n;
    }

    // Modify an element adjacent to the longest arithmetic subarray;
    // this always increases its length by 1
    ans++;

    // suf[i]: the longest arithmetic subarray starting at nums[i]
    const suf = Array.from({ length: n }, () => [1, 0]);

    for (let i = n - 2; i >= 0; i--) {
        const d = nums[i + 1] - nums[i];

        if (suf[i + 1][1] === d) {
            suf[i] = [suf[i + 1][0] + 1, d];
        } else {
            suf[i] = [2, d];
        }
    }
    // Enumerate the element to modify
    for (let i = 1; i < n - 1; i++) {
        const d = nums[i + 1] - nums[i - 1];

        // The modified element must be an integer
        if (d % 2 !== 0) {
            continue;
        }

        const diff = d / 2;

        // Case 1: Append two elements to the left arithmetic subarray
        if (pre[i - 1][1] === diff) {
            ans = Math.max(ans, pre[i - 1][0] + 2);
        }

        // Case 2: Prepend two elements to the right arithmetic subarray
        if (suf[i + 1][1] === diff) {
            ans = Math.max(ans, suf[i + 1][0] + 2);
        }
         // Case 3: Connect the arithmetic subarrays on both sides
        if (pre[i - 1][1] === diff && suf[i + 1][1] === diff) {
            ans = Math.max(ans, pre[i - 1][0] + suf[i + 1][0] + 1);
        }
    }

    return ans;
};