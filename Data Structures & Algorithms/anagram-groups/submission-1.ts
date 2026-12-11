class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {

        // we can go through all of the strings and we can sort them
        let seen_map: Map<string,string[]> = new Map<string,string[]>()
        let new_str_array: string[] = []
        let result: string[][] = []
        let n: number = strs.length

        for (let i: number = 0;i<n;i++){ // O(nlogn)
            // turn it into an array, sort it, turn it back into a string
            let new_string: string = strs[i].split("").sort().join("")
            new_str_array.push(new_string)
        }

        for (let i: number = 0;i<n;i++){
            // is the string in the hashmap?
            if (seen_map.has(new_str_array[i])){
                seen_map.get(new_str_array[i]).push(strs[i])
            }
            else {
                // if it's a new element in the hashmap, we add the entry
                seen_map.set(new_str_array[i],[strs[i]])
            }
        }

        // return all the hashmap value entries
        
        for (const [key, value] of seen_map){
            result.push(value)
        }
        
        return result

    }
}
