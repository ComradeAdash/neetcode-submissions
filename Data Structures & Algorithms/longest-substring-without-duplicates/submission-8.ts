class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {

        let duplicates: Map<string, number> = new Map<string,number>()
        let longest_length: number = 0;
        let n: number = s.length
        
        // window indices
        let right: number = 0
        let left: number = 0

        for (let i: number = 0;i<n;i++){

            // if there is a duplicate, we need to change the window size!, from the left
            while (duplicates.has(s[i])){
                // deleting from the left
                duplicates.delete(s[left])
                left++
            }

            duplicates.set(s[i],i)
            right++;

            longest_length = Math.max(longest_length, right - left)
        }

        return longest_length

    }
}
