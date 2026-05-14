function bubbleSort(arr) {
    let n = arr.length;

    for (let i = 0; i < n; i++) {

        // Compare adjacent elements
        for (let j = 0; j < n - i - 1; j++) {

            // Swap if elements are in wrong order
            if (arr[j] > arr[j + 1]) {

                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;
}

// Example
let numbers = [5, 2, 8, 1, 3];

console.log(bubbleSort(numbers));