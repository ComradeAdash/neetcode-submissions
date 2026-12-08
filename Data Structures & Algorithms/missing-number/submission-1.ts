class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        // we know the range is [0, ... n]

        // we are only missing one number

        // let sorted_nums: number[] = nums.sort() - O(nlogn)
        
        let num_map: Map<number,number> = new Map<number,number>();
        let n: number = nums.length

        for (let i: number = 0;i<n;i++){
            num_map.set(nums[i],i);
        }

       for (let i: number = 0;i<n+1;i++){
            if (!num_map.has(i)){
                return i
            }
       }


        
        



    }
}
