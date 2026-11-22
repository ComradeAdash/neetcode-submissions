class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        
        # row = price
        # col = day

        best_profit = 0
        min_price = float('inf')

        for day in range(len(prices)):
            min_price = min(min_price,prices[day])

            buy = min_price
            sell = prices[day]
            profit = sell - buy

            best_profit = max(profit,best_profit)

                    
        return best_profit