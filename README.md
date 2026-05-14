# DSA Homework

## Student Information
Name: Ly Minh Hanh

---

# 1. Binary Search

Binary search is a searching algorithm used to find a value inside a sorted array. Instead of checking every element one by one, binary search repeatedly checks the middle element of the array.

If the target value is equal to the middle value, the search is complete.

If the target value is smaller than the middle value, the search continues on the left half.

If the target value is larger than the middle value, the search continues on the right half.

This process continues until the value is found or the search area becomes empty. Binary search is efficient because it reduces the search space by half during each step.

## Code

See `binary-search.js`

## Step-by-Step Example

1. The program checks the middle value of the array, which is 5.
2. Since 5 is smaller than 7, the program searches the right side of the array.
3. The new array becomes [7,9,11].
4. The program checks the middle value again, which is 7.
5. Since 7 is equal to the target value 7, the program finds the answer.
6. The program returns index 3.

---

# 2. Bubble Sort

Bubble sort is a simple sorting algorithm that sorts data by repeatedly comparing adjacent elements. If two adjacent elements are in the wrong order, they are swapped.

During each round, the largest unsorted value moves to the end of the array. This is why it is called “bubble sort” because larger values “bubble up” to the top.

The process repeats until the array is completely sorted.

Bubble sort is easy to understand and implement, but it is not efficient for large datasets because it requires many comparisons and swaps.

## Code

See `bubble-sort.js`

## Step-by-Step Example

1. The program compares 5 and 2.
2. Since 5 > 2, the values are swapped.
3. The array becomes [2,5,8,1,3].
4. The program compares 5 and 8.
5. Since 5 < 8, no swap happens.
6. The program compares 8 and 1.
7. Since 8 > 1, the values are swapped.
8. The array becomes [2,5,1,8,3].
9. The program compares 8 and 3.
10. Since 8 > 3, the values are swapped.
11. The array becomes [2,5,1,3,8].
12. The program repeats the process until the array becomes [1,2,3,5,8].
