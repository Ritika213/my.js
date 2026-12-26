//Given an array arr[] of distinct integers, find the minimum number of deques required to arrange the elements in 
// increasing order.

//Process the elements from left to right.
//Each element must be inserted at either the front or the back of any existing deque, or into a new empty deque.
//Once inserted, an element cannot be moved or removed.
//After processing all elements, each deque must contain its elements in increasing order.
//The deques can be arranged in some order such that concatenating them gives the sorted array.
Examples:

Input: arr = [3, 6, 0, 9, 5, 4]
Output: 2
Explanation// After inserting 3, 6, 0, 9, deque holds [0, 3, 6, 9], and 5 cannot be inserted at either end 
//while maintaining the increasing order. Hence, one deque is not enough. The elements can be arranged into 
// two deques: [0, 3] and [4, 5, 6, 9]. Concatenating them forms a sorted array. Hence, the minimum number of 
// deques required is 2.

Input: arr = [50, 45, 55, 60, 65, 40, 70, 35, 30, 75]
Output: 1
Explanation:// All elements can be inserted into a single deque to obtain [30, 35, 40, 45, 50, 55, 60, 65, 70, 75].
// Hence, only one deque is required.
Constraints

//1 ≤ arr.size() ≤ 105
//0 ≤ arr[i] ≤ 109
//All elements of arr are distinct.


class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minDeques(arr) {
        let n = arr.length;
        if (n === 0) return 0;

        let v = [];

        for (let i = 0; i < n; i++) {
            v.push({ value: arr[i], index: i });
        }

        v.sort((a, b) => a.value - b.value);

        let count = 1;
        let increasing = false;

        for (let i = 1; i < n; i++) {
            if (v[i].index > v[i - 1].index) {
                increasing = true;
            } 
            else if (increasing) {
                count++;
                increasing = false;
            }
        }

        return count;
    }
}