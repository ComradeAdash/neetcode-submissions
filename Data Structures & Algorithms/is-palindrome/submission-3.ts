class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        // we need to consider only alphanumeric characters
        // normalize our input string input, with a regex expression
        // ^ is the negate symbol, so everything WITHOUT these things
        // ^ negates the character set
        const new_s: string = s.replace(/[^a-zA-Z0-9]/g,"").toLowerCase();
        console.log(new_s)
        const length: number = new_s.length;

        let i: number = 0
        let j: number = length - 1

        while (i <= j){

            if (new_s[i] != new_s[j]){
                return false
            }
            i++ 
            j--
        }

        return true

    }
}
