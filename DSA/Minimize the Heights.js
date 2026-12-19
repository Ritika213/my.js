//Given an array arr[] representing the heights of n towers and a positive integer k. For each tower,
//  perform exactly one of the following operations exactly once:

//Increase its height by k, or
//Decrease its height by k.
//After performing the operation on every tower, the height of any tower must not become negative.

//Return the minimum possible difference between the heights of the tallest and the shortest towers
//  after modifying all the towers.

Examples :

Input: k = 2, arr = [1, 5, 8, 10]
Output: 5
Explanation:// The array can be modified as [1+k, 5-k, 8-k, 10-k] = [3, 3, 6, 8]. The difference between the 
//largest and the smallest is 8-3 = 5.
Input: k = 3, arr = [3, 9, 12, 16, 20]
Output: 11
Explanation// The array can be modified as [3+k, 9+k, 12-k, 16-k, 20-k] = [6, 12, 9, 13, 17]. The difference
// between the largest and the smallest is 17-6 = 11. 

Constraints

//1 ≤ k, arr[i] ≤ 107
//1 ≤ arr.size() ≤ 105


/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */

class Solution {
    getMinDiff(arr, k) {
        
        let n = arr.length;
        if(n===1)
        {
            return 0;
        }
        arr.sort((a,b)=>a-b);
        
        let aks = arr[n-1] - arr[0];
        
        let s = arr[0] + k;
        let l = arr[n-1] - k;
        for(let i = 0 ;i<n-1;i++)
        {
            let mini = Math.min(s,arr[i+1] - k);
            let maxi = Math.max(l,arr[i]+k);
            if(mini>=0)
            {
              aks = Math.min(aks,maxi-mini);  
            }
            
        }
        return aks; 
    }
}