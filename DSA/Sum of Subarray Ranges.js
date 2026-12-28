//Given an integer array arr[], find the sum of the ranges of all possible non-empty subarrays.

//The range of a subarray is defined as the difference between its maximum and minimum elements (i.e., maximum - minimum).

Note:// The sum of all subarray ranges is guaranteed to fit in a 32-bit signed integer.

Examples:

Input: arr = [1, 2, 3]
Output: 4
Explanation// All possible non-empty subarrays and their corresponding ranges are:
//[1] -> 1 - 1 = 0
//[2] -> 2 - 2 = 0
//[3] -> 3 - 3 = 0
//[1, 2] -> 2 - 1 = 1
//[2, 3] -> 3 - 2 = 1
//[1, 2, 3] -> 3 - 1 = 2
//Therefore, the sum of all subarray ranges is 0 + 0 + 0 + 1 + 1 + 2 = 4.

Input: arr = [-32, 0, -2, 72]
Output: 318
Explanation:// All possible non-empty subarrays and their corresponding ranges are:
//[-32] -> -32 - (-32) = 0
//[0] -> 0 - 0 = 0
//[-2] -> -2 - (-2) = 0
//[72] -> 72 - 72 = 0
//[-32, 0] -> 0 - (-32) = 32
//[0, -2] -> 0 - (-2) = 2
//[-2, 72] -> 72 - (-2) = 74
//[-32, 0, -2] -> 0 - (-32) = 32
//[0, -2, 72] -> 72 - (-2) = 74
//[-32, 0, -2, 72] -> 72 - (-32) = 104
//Therefore, the sum of all subarray ranges is 0 + 0 + 0 + 0 + 32 + 2 + 74 + 32 + 74 + 104 = 318.
Constraints

//1 ≤ arr.size() ≤ 105
//-103 ≤ arr[i] ≤ 103



class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    subarrayRanges(arr) {
        let n = arr.length;
        let left = new Array(n);
        let right = new Array(n);
        let st = [];

        // Previous Greater Element
        for (let i = 0; i < n; i++) {
            while (st.length > 0 && arr[st[st.length - 1]] < arr[i]) {
                st.pop();
            }
            left[i] = st.length === 0 ? -1 : st[st.length - 1];
            st.push(i);
        }

        st = [];

        // Next Greater or Equal Element
        for (let i = n - 1; i >= 0; i--) {
            while (st.length > 0 && arr[st[st.length - 1]] <= arr[i]) {
                st.pop();
            }
            right[i] = st.length === 0 ? n : st[st.length - 1];
            st.push(i);
        }

        let maxSum = 0;

        for (let i = 0; i < n; i++) {
            maxSum += arr[i] * (i - left[i]) * (right[i] - i);
        }

        st = [];

        // Previous Smaller Element
        for (let i = 0; i < n; i++) {
            while (st.length > 0 && arr[st[st.length - 1]] > arr[i]) {
                st.pop();
            }
            left[i] = st.length === 0 ? -1 : st[st.length - 1];
            st.push(i);
        }

        st = [];

        // Next Smaller or Equal Element
        for (let i = n - 1; i >= 0; i--) {
            while (st.length > 0 && arr[st[st.length - 1]] >= arr[i]) {
                st.pop();
            }
            right[i] = st.length === 0 ? n : st[st.length - 1];
            st.push(i);
        }

        let minSum = 0;

        for (let i = 0; i < n; i++) {
            minSum += arr[i] * (i - left[i]) * (right[i] - i);
        }

        return maxSum - minSum;
    }
}
