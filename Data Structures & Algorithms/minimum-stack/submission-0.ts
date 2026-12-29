class MinStack {

    // we can construct the stack if we just
    // follow a lifo orde
    // we can do this if we use an array and insert front, delete at the front. 
    // or just doing operations at the end

    // to maintain stack operations in O(1), keep an array of the minimums, as we can lose stack items
    // and we'd need to go back to other mins we found earlier!
    stack: number[];
    stack_min: number[]
    size: number;

    constructor() {
        this.stack = []
        this.size = 0
        this.stack_min = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {   
        this.stack.push(val)

        if (this.size == 0){
            this.stack_min.push(val)
        }
        else{
            this.stack_min.push(Math.min(this.stack_min[this.stack_min.length-1],val))
        }
        this.size++
    }

    /**
     * @return {void}
     */
    pop(): void {
        this.stack.pop()
        this.stack_min.pop()
        this.size--
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.size-1]
    }

    /**
     * @return {number}
     */
    getMin(): number {
        // getting the min has to be O(1), so we need to compare each time we insert a new element!
        return this.stack_min[this.stack_min.length-1]
    }
}
