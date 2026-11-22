# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next

class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        
        # so just get the head of the list
        # we need to return the new head of the list

        prev = None
        curr = head

        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr

            # leaving this as curr = curr.next means we lose our way forward. 
            curr = nxt

        return prev