class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        # find the subarray with the largest sum and return the sum

        if len(nums) == 0:
            return 0
        
        if len(nums) == 1:
            return nums[0]

        largest_sum = nums[0]
        current_sum = 0

        # if the next number we choose makes us go negative, 
        # we wont get the right solution?

        # this is a sliding window greedy problem

        # get rid of a prefix if its negative, negatives dont add any value to us

        for i in range(len(nums)):
            
            if current_sum < 0:
                current_sum = 0
            
            current_sum += nums[i]
            largest_sum = max(current_sum, largest_sum)
                
        return largest_sum
        






        