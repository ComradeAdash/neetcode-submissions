class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        
        // store a hashmap with all of the seen elements
        // <key,value> -> <nums[i],i>
        const seen = new Map<number,number>();
        let result: number[];

        for (let i: number = 0;i<nums.length;i++){
            // if seen[need] in the map, return the indices
            
            let need: number = target - nums[i]
            
            if (seen.has(need) && seen.get(need) !== i){ //hashmap is not empty
                let result = [seen.get(need), i]
                return result
            }

            // dont overwrite the map
            seen.set(nums[i],i);
        }

        return result
    }
}
