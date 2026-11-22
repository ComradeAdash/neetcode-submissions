class Solution:
    def isPalindrome(self, s: str) -> bool:

        # a single character is a palindrome
        if len(s) == 1:
            return True

        # we need to strip the string of any other characters
        # except for alphanumerical characters

        new_str = "".join(ch for ch in s if ch.isalnum()).lower()
        print(new_str)

        i = 0
        j = (len(new_str) - 1)

        # now for longer strings

        while i <= j:
            if new_str[i] != new_str[j]:
                return False
            i += 1
            j -= 1

        return True