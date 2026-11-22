class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        
        # an island is a group of 1s in which every 1 is reachable from any other 1\

        # find the number of gropups by visiting a  group only once?

        num_islands = 0
        visited = set()
        n = len(grid)
        m = len(grid[0]) # rows have the same length?

        # Our DFS must work with the representation that we are given

        def dfs(row, col):
 
            # when we are exploring nodes, and going down
            # we check, up, down, left, or right thats how we keep on exploring

            def explore(row, col):
                if (row,col) in visited:
                    return
                if row < 0 or row >= n:
                    return
                if col < 0 or col >= m:
                    return
                if grid[row][col] == "0":
                    return 

                visited.add((row,col))

                # recursively explore left, right, up, and down
                explore(row - 1,col)
                explore(row + 1, col)
                explore(row,col+1)
                explore(row,col-1)
            
            explore(row,col)

            return

        for i in range(len(grid)):
            for j in range(len(grid[i])):
                # check what each node is connected to
                if grid[i][j] == "1" and (i,j) not in visited:
                    dfs(i,j)
                    num_islands += 1

        return num_islands


