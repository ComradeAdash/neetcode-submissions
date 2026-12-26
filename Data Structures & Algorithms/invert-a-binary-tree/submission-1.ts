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

        // base case
        if (root == null){
            return root
        }
        else{

            // visit first / do the work

            let temp: TreeNode = root.left
            root.left = root.right
            root.right = temp

            // recursive steps for the left and the right
            this.invertTree(root.left)
            this.invertTree(root.right)

            return root
        }

    }
}
