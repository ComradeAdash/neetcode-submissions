class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {

        // have a hashmap of seen characters

        // and we keep track of where the current substring starts, so if we get a 
        // mismatch, we can start at the next character in the string with no dupes

        //hashmap of elements that are in the current substring window
        const seen: Map<string,number> = new Map<string,number>();

        const n: number = s.length;
        let longest: number = 0

        // abcbtcjkl
        // reset the window to wherever the first location of the mismatch is

        // sliding window indices
        let start_substring: number = 0

        for (let i: number= 0;i<n;i++){
            // check if the letter has been seen before, then we have a duplicate
            if (seen.has(s[i])){

                while (seen.has(s[i])){ // check for duplicates
                    seen.delete(s[start_substring])
                    start_substring++
                }

                seen.set(s[i],i)
            }
            else{
                // doing only i (end_substring) - start_substring gives the
                // steps between those, leaving behind 1 letter, thats why we add 1
                seen.set(s[i],i)
                longest = Math.max(longest, i - start_substring + 1)
            }
        }

        return longest

    }
}
