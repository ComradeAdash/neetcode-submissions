class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        
        chars_s = {}
        chars_t = {}
        
        # Check if the strings are compatible right away
        if len(s) != len(t):
            return False
        else:
            # The strings are the same length, but do they have the same characters now?
            
            for i in range(len(s)):
                # zero is the default value if nothing exists
                chars_s[s[i]] = 1 + chars_s.get(s[i], 0) 
                
                # geting the character, and mapping count to character in the hashmap
                chars_t[t[i]] = 1 + chars_t.get(t[i], 0)
            

            for char in chars_s:
                
                # this is checking the character counts in the hashmap
                if chars_s[char] != chars_t.get(char,0):
                    return False
            
            return True