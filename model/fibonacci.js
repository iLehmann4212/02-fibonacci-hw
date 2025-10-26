const fibonacci_result = new Fibonacci(8);

for(const value of fibonacci_result){
    console.log(value);
}

export function Fibonacci(quantity) {
    this[Symbol.iterator] = function () {
        return {
            count: 0,
            current: 1,
            last: 1,
            next: function () {
                if (this.count >= quantity) {
                    return {done: true};
                }
                let res;
                if (this.count < 2) {
                    res = 1;
                } else {
                    res = this.last + this.current;
                    this.last = this.current;
                    this.current = res;
                }
                this.count++;
                return {value: res,done: false};
            }
        };
    };
}
