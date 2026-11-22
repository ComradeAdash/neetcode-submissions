# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next

class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:

        if (head == None):
            return head
        
        
        prev = None
        current = head

        while (current != None):

            next_node = current.next
            
            current.next = prev
            prev = current # this is now the head

            current = next_node
            

        return prev