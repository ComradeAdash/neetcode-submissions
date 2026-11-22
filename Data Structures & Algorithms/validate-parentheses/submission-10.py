class Solution:
    def isValid(self, s: str) -> bool:
        # we need to validate that all of the braces and their types are closed
        # ie opening, AND closing brace () 
        # they must be closed in the correct order

        # a stack is LIFO

        # we can achieve stack functionality by just using a python list. 
        
        #stack.append() - add item
        #stack.pop() - get rid of item

        #  s = "([{}])"

        # open - ([
        # closed - 

        # {{


        open_stack = []

        for item in s:
            # opening brackets
            if (item == '(') or (item == '{') or (item == '['):
                open_stack.append(item)
            # closing brackets
            else: 
                if (len(open_stack) != 0): # if the stack is not empty
                    if item == ")" and open_stack[-1] == "(":
                        open_stack.pop()
                    elif item == "}" and open_stack[-1] == "{":
                        open_stack.pop()
                    elif item == "]" and open_stack[-1] == "[":
                        open_stack.pop()
                    else:
                        return False
                else:
                    # closing brackets, but the stack is empty, so that means false!
                    return False
        
        if (len(open_stack) == 0):
            return True
        else:
            return False
          
 