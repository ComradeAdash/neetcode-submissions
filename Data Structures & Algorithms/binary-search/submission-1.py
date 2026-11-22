class Solution:
    def search(self, nums: List[int], target: int) -> int:
        # we need to keep track of low mid and high

        low = 0 
        high = len(nums)-1

        # we need a looping condition
        # while low != high, means there is space left to split

        # 4 5 6
        # 3 + 5 = 8 / 2 = 4 = arr[4] = 5! thats the new mid!

        while (low <= high):

            # we need to recalculate mid now with the new high and low
            # just low + high // 2 (REMEMBER HOW TO GET THE AVERAGE)
            mid = (low + high) // 2
            # continously check if mid == target
            if (nums[mid] == target):
                return mid
            
            # target was not found, we need to decide how to split
            # we know that the array that we got was sorted
            # we can base our decision on that

            # if nums[mid] < target
            if nums[mid] < target:
                # keep right half
                #high stays the same
                low = mid + 1 # low is now the right of mid
            else:
                high = mid - 1 #high is now the left of mid

        return -1
            



