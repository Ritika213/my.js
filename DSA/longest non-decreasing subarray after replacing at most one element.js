//given an integer array nums.

//You are allowed to replace at most one element in the array with any other integer value of your choice.

//Return the length of the longest non-decreasing subarray that can be obtained after performing at most one replacement.

//An array is said to be non-decreasing if each element is greater than or equal to its previous one (if it exists).

 

//Example 1:

Input: nums = [1,2,3,1,2]

Output: 4

Explanation

//Replacing nums[3] = 1 with 3 gives the array [1, 2, 3, 3, 2].

//The longest non-decreasing subarray is [1, 2, 3, 3], which has a length of 4.
//Example 2:

Input: nums = [2,2,2,2,2]

Output: 5

Explanation:

//All elements in nums are equal, so it is already non-decreasing and the entire nums forms a subarray of length 5.

 

Constraints:

1 <= nums.length <= 105
-109 <= nums[i] <= 109​​​​​​​

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
   let ans = 1, prevKeep = 0, keep = 1, changed = 1;

    for (let i = 1; i < nums.length; i++) {
        const ordered = nums[i] >= nums[i - 1];
        let nextChanged = ordered ? changed + 1 : 2;

        if (i >= 2 && nums[i] >= nums[i - 2]) {
            nextChanged = Math.max(nextChanged, prevKeep + 2);
        }

        ans = Math.max(ans, keep + 1, nextChanged);
        prevKeep = keep;
        keep = ordered ? keep + 1 : 1;
        changed = nextChanged;
    }

    return ans; 
};