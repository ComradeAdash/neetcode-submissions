class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        
        // loop through every combinaton O(N^2)
        // if we get a sum = target, we just return the indices

        for (let i: number = 0;i < nums.length;i++){
            for (let j: number = i+1;j < nums.length;j++){
                if ((nums[i] + nums[j] == target) && (i != j)){
                    let result: number[] = [i,j]
                    return result
                }
            }
        }
    }
}
