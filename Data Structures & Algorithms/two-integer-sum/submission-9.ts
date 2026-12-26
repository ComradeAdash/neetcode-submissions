class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {

        let n: number = nums.length
        let seen: Map<number, number> = new Map<number,number>()

        for (let i: number = 0;i<n;i++){
            let need: number = target - nums[i]

            if (seen.has(need)){
                return [seen.get(need), i]
            }
            else{
                seen.set(nums[i],i)
            }
        }

        return []
    }
}
