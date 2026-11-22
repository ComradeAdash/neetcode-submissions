class Solution:
    def twoSum(self, numbers: List[int], target: int) -> List[int]:
        index_0 = 0
        index_n = len(numbers)-1
        result = []

        # While the indexes are different, lets loop and see what we have
        while (index_0 != index_n):
            sum = numbers[index_0] + numbers[index_n]
            if sum == target:
                result = [index_0+1, index_n+1] 
                break
            else:
                # We know that the numbers array is sorted
            
                if sum >= target:
                    # value needs to be smaller
                    index_n = index_n - 1
                else:
                    # value needs to be bigger
                    index_0 = index_0 + 1
                
                
        return result