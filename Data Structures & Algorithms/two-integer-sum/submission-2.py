class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:

        seen= {}
        
        for i in range(len(nums)):
            num_need = target - nums[i]

            if num_need in seen:
                return [seen[num_need],i]
            
            seen[nums[i]] = i

