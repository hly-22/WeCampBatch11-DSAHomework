function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {

        // Find middle index
        let middle = Math.floor((left + right) / 2);

        // Check if target is found
        if (arr[middle] === target) {
            return middle;
        }

        // Search left half
        else if (target < arr[middle]) {
            right = middle - 1;
        }

        // Search right half
        else {
            left = middle + 1;
        }
    }

    // Return -1 if target is not found
    return -1;
}

// Example
let numbers = [1, 3, 5, 7, 9, 11];

console.log(binarySearch(numbers, 7));
