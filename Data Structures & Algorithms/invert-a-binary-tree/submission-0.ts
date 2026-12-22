/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode {

        // we are inverting the binary tree in place

        if (root == null){
            return null
        }
        else{
            // If we are doing top down work than we need to do a pre-order
            // visit(root), left, right

            // visit

            // swap the left and right node!
            let temp_node: TreeNode = root.right
            root.right = root.left
            root.left = temp_node


            // left + right
            let left: TreeNode = this.invertTree(root.left)
            let right: TreeNode = this.invertTree(root.right)

            return root

        }

    }
}
