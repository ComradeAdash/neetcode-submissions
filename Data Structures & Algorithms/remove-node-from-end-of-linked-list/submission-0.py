# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next

class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        if head == None:
            return head
        
        # traversal
        prev = None
        size_current = head
        size = 0
        index = 0

        while (size_current != None):
            size_current = size_current.next
            size += 1

        # Now we know the size of the linked list
        
        current = head

        while (current != None):

            if (index == (size - n)):
                if (prev == None and current.next == None): # single element
                    head = None
                elif (prev == None): # first element
                    head = current.next
                    current = None
                    break
                elif (current.next == None): # last element
                    prev.next = None
                    current = None
                    break
                else: # between two nodes
                    prev.next = current.next
                    current = None
                    break

            prev = current
            current = current.next
            index += 1
        
        return head