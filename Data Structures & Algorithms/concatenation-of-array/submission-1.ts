class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {
        let ans: number[] = []
        let n: number = nums.length
        for (let i: number = 0;i<n*2;i++){
            if (i < n){ // first concatenation
                ans.push(nums[i]);
            }
            else{
                console.log(nums[i-n]);
                ans.push(nums[i-n]);
            }  
        }
        return ans
    }
}
