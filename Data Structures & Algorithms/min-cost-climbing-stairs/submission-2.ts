class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost: number[]): number {

        /* 
        1) OPT(i) min cost for getting to the top of the stairs, and we 
           get the answer OPT(n)
        
        2) We have to look at the previous steps and see what we got, to get the minimum

            OPT(i) = cost[i] + min(OPT(i-1),OPT(i-2))
        
        3) Why is this correct?

        4) Base Cases:

            there is either 0 steps, or 1 step
            step 0 
            step 1 = pay the current cost
            step 2 = means we can just run the algo as normal

        5) da code

        6) Big(O) = filling our dp table is O(n)
           Space = O(N) for our arrays
        */

        // base cases
        const n: number = cost.length;
        if (n == 1){ // if its empty array, nothing happen, if start at step 1, only 1 step, 2, algo does rest
            return cost[0]
        }
        
        let dp: number[] = new Array(n+1).fill(0);

        dp[0] = cost[0]
        console.log(dp[0])
        dp[1] = cost[1]
        console.log(dp[1])

        for (let i: number = 2;i<n;i++){
            dp[i] = cost[i] + Math.min(dp[i-1],dp[i-2])
        }

        return Math.min(dp[n-1],dp[n-2]) // final step has no cost CAUSE WE ARAE DONE STEPPIN NO STEPPIN

    }
}
