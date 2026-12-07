class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let num_set: Set<number> = new Set<number>();
        let seen: boolean = false

        for (let x of nums){
            if (num_set.has(x)){
                return true
            }
            num_set.add(x)
        }
        
        return false
    }
}
