// finding the number of elements in the array
var nums = [2, 4, 5, 2, 1, 2];
var count = 0;
function numberOfOccurences(temp) {
    for (var i = 0; i <= (nums.length) - 1; i++) {
        if (nums[i] === temp) {
            count = count + 1;
        }
    }
    return count;
}
console.log(numberOfOccurences(5));
function factorial(x) {
    var result = 1;
    var initialNum = 1;
    if (typeof x === "number") {
        console.log("Valid number for which factorial can be calculated");
        for (var i = initialNum; i <= x; i++) {
            result = result * i;
        }
    }
    else {
        console.log("Invalid");
        return -1;
    }
    return result;
}
console.log(factorial(5));
