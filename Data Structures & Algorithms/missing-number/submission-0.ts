class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        // we know the range is [0, ... n]

        // we are only missing one number

        let sorted_nums: number[] = nums.sort()

        // [0,2,3]

        for (let i: number = 0;i<nums.length;i++){
            if (nums[i] != i){ // there is a mismatch
                if (i == (nums[i] - 1)){
                    return (nums[i] - 1)
                }
            }
            else{ // reached the end of the array
                if (i == nums.length-1){
                    //console.log(nums[i] + 1)
                    return (nums[i] + 1)
                }
            }
        }
        
        



    }
}
