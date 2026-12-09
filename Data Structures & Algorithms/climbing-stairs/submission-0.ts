class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        if (n <= 2){
            return n
        }
        // dp array
        let dp: number[] = new Array(n).fill(0);

        dp[1] = 1;
        dp[2] = 2

        for (let i: number = 3;i<=n;i++){
            dp[i] = dp[i-1] + dp[i-2]
        }

        return dp[n]
    }
}
